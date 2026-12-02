import { ui, defaultLang } from './ui';

type UI = typeof ui;
type Lang = keyof UI;

export function getLangFromUrl(url: URL): Lang {
	const [, lang] = url.pathname.split('/');

	if (lang in ui) {
		return lang as Lang;
	}

	return defaultLang;
}

export function useTranslations(lang: Lang) {
	return function t(key: keyof UI['en']) {
		return ui[lang][key] ?? ui[defaultLang][key];
	};
}