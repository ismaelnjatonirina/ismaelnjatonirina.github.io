type TranslationResult = {
	detectedLanguage: string;
	confidence: number;
};

type LanguageDetectorInstance = {
	detect: (text: string) => Promise<TranslationResult[]>;
};

type TranslatorInstance = {
	translate: (text: string) => Promise<string>;
};

type BrowserAI = Window & {
	LanguageDetector?: {
		create: () => Promise<LanguageDetectorInstance>;
	};
	Translator?: {
		create: (options: { sourceLanguage: string; targetLanguage: string }) => Promise<TranslatorInstance>;
	};
};

type TextUpdate = {
	value: string;
	set: (value: string) => void;
};

const defaultSourceLanguage = 'en';
const ignoredContentSelector =
	'script, style, noscript, svg, code, pre, textarea, [translate="no"], #auto-translation-status';
const translatableAttributes = ['alt', 'aria-label', 'placeholder', 'title'];

const originalText = new WeakMap<Text, string>();
const originalAttributes = new WeakMap<Element, Map<string, string>>();
const translators = new Map<string, Promise<TranslatorInstance>>();
let detectorPromise: Promise<LanguageDetectorInstance> | undefined;
let pendingTarget: string | undefined;
let pendingError: unknown;

function getStatusMessage(state: 'preparing' | 'translating' | 'complete' | 'unsupported' | 'failed', lang: string) {
	const messages = {
		en: {
			preparing: 'Preparing the on-device translation model…',
			translating: 'Translating the remaining page text…',
			complete: 'The page has been translated.',
			unsupported: 'Automatic translation requires a recent desktop version of Chrome or Edge.',
			failed: 'Automatic translation failed. Check browser language support and try again.',
		},
		fr: {
			preparing: 'Préparation du modèle de traduction sur votre appareil…',
			translating: 'Traduction automatique du texte restant…',
			complete: 'La page a été traduite.',
			unsupported: 'La traduction automatique nécessite une version récente de Chrome ou Edge sur ordinateur.',
			failed: 'La traduction automatique a échoué. Vérifiez la prise en charge des langues et réessayez.',
		},
	};

	const language = lang.split('-')[0] === 'fr' ? 'fr' : 'en';
	return messages[language][state];
}

function showStatus(
	state: 'preparing' | 'translating' | 'complete' | 'unsupported' | 'failed',
	lang: string
) {
	const status = document.getElementById('auto-translation-status');
	if (!status) return;

	status.hidden = false;
	status.dataset.state = state;
	status.textContent = getStatusMessage(state, lang);

	if (state === 'complete') {
		window.setTimeout(() => {
			if (status.isConnected && status.dataset.state === 'complete') status.hidden = true;
		}, 5000);
	}
}

function reportFailure(error: unknown, lang: string) {
	pendingError = error;
	console.error('Automatic page translation failed:', error);
	showStatus('failed', lang);
}

function prepareTranslationModels(targetLanguage: string, sourceLanguage: string) {
	const browserAI = window as BrowserAI;
	if (!browserAI.LanguageDetector || !browserAI.Translator) {
		showStatus('unsupported', targetLanguage);
		return;
	}

	try {
		detectorPromise = browserAI.LanguageDetector.create();
		void detectorPromise.catch((error: unknown) => reportFailure(error, targetLanguage));

		const sourceLanguages = new Set([sourceLanguage, defaultSourceLanguage]);
		for (const source of sourceLanguages) {
			if (source === targetLanguage) continue;

			const key = `${source}:${targetLanguage}`;
			if (translators.has(key)) continue;

			const translatorPromise = browserAI.Translator.create({
				sourceLanguage: source,
				targetLanguage,
			});
			translators.set(key, translatorPromise);
			void translatorPromise.catch((error: unknown) => {
				if (translators.get(key) === translatorPromise) translators.delete(key);
				reportFailure(error, targetLanguage);
			});
		}
	} catch (error) {
		reportFailure(error, targetLanguage);
	}
}

function getOriginalAttribute(element: Element, attribute: string) {
	let attributes = originalAttributes.get(element);
	if (!attributes) {
		attributes = new Map();
		originalAttributes.set(element, attributes);
	}

	if (!attributes.has(attribute)) {
		attributes.set(attribute, element.getAttribute(attribute) ?? '');
	}
	return attributes.get(attribute) ?? '';
}

async function translateValue(
	value: string,
	detector: LanguageDetectorInstance,
	targetLanguage: string
) {
	const text = value.trim();
	if (text.length < 3 || !/\p{L}/u.test(text)) return undefined;

	const [result] = await detector.detect(text);
	if (!result || result.confidence < 0.45) return undefined;

	const sourceLanguage = result.detectedLanguage.split('-')[0];
	if (sourceLanguage === targetLanguage.split('-')[0]) return undefined;

	const translatorPromise = translators.get(`${sourceLanguage}:${targetLanguage}`);
	if (!translatorPromise) {
		throw new Error(`No translation model was prepared for ${sourceLanguage} to ${targetLanguage}.`);
	}

	const translator = await translatorPromise;
	return translator.translate(text);
}

function collectTextUpdates() {
	const updates: TextUpdate[] = [];
	const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
	let currentNode = walker.nextNode();

	while (currentNode) {
		const node = currentNode as Text;
		const parent = node.parentElement;
		if (parent && !parent.closest(ignoredContentSelector)) {
			const value = originalText.get(node) ?? node.data;
			if (value.trim()) {
				originalText.set(node, value);
				updates.push({
					value,
					set: (translated) => {
						const leadingSpace = value.match(/^\s*/)?.[0] ?? '';
						const trailingSpace = value.match(/\s*$/)?.[0] ?? '';
						node.data = `${leadingSpace}${translated.trim()}${trailingSpace}`;
					},
				});
			}
		}
		currentNode = walker.nextNode();
	}

	for (const element of document.body.querySelectorAll('[alt], [aria-label], [placeholder], [title]')) {
		if (element.closest(ignoredContentSelector)) continue;

		for (const attribute of translatableAttributes) {
			if (!element.hasAttribute(attribute)) continue;
			const value = getOriginalAttribute(element, attribute);
			if (!value.trim()) continue;
			updates.push({
				value,
				set: (translated) => element.setAttribute(attribute, translated.trim()),
			});
		}
	}

	return updates;
}

async function translatePage(targetLanguage: string) {
	if (!detectorPromise) {
		showStatus('unsupported', targetLanguage);
		pendingTarget = undefined;
		return;
	}

	if (pendingError) {
		showStatus('failed', targetLanguage);
		pendingTarget = undefined;
		pendingError = undefined;
		detectorPromise = undefined;
		return;
	}

	showStatus('translating', targetLanguage);

	try {
		const detector = await detectorPromise;
		const updates = collectTextUpdates();
		let failed = false;

		for (let index = 0; index < updates.length; index += 8) {
			const batch = updates.slice(index, index + 8);
			await Promise.all(
				batch.map(async ({ value, set }) => {
					try {
						const translated = await translateValue(value, detector, targetLanguage);
						if (translated) set(translated);
					} catch (error) {
						failed = true;
						console.error('Could not translate page text:', error);
					}
				})
			);
		}

		showStatus(failed ? 'failed' : 'complete', targetLanguage);
	} catch (error) {
		reportFailure(error, targetLanguage);
	} finally {
		pendingTarget = undefined;
		pendingError = undefined;
		detectorPromise = undefined;
	}
}

export function initializeAutomaticTranslation() {
	document.addEventListener(
		'click',
		(event) => {
			const clickedElement = event.target;
			if (!(clickedElement instanceof Element)) return;

			const link = clickedElement.closest<HTMLAnchorElement>('[data-translation-target]');
			const targetLanguage = link?.dataset.translationTarget;
			const sourceLanguage = document.documentElement.lang;
			if (!targetLanguage || targetLanguage === sourceLanguage) return;

			pendingTarget = targetLanguage;
			pendingError = undefined;
			showStatus('preparing', targetLanguage);
			prepareTranslationModels(targetLanguage, sourceLanguage);
		},
		true
	);

	document.addEventListener('astro:load', () => {
		if (!pendingTarget || document.documentElement.lang !== pendingTarget) return;
		void translatePage(pendingTarget);
	});
}
