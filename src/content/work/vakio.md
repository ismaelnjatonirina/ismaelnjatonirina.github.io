---
title: Vak.io — Text-to-speech mobile app
publishDate: 2023-03-02 12:00:48
img: /assets/stock-0.png
img_alt: Vak.io text-to-speech mobile application
description: A mobile text-to-speech app that uses AI to read text from images aloud.
liveUrl: "" 
tags:
  - Design
  - Dev
  - User Testing
---

## Project overview

Vak.io is a mobile text-to-speech app that uses AI to read text from images aloud. The interface was designed before the application was built.

## Interface

<img
  src="/assets/ui_vak.PNG"
  alt="Screenshot of the Vak.io mobile application interface"
  id="lightbox-trigger"
  style="max-width: 860px; cursor: zoom-in; border-radius: 10px;"
  ondblclick="openLightbox()"
/>

<div
  id="lightbox"
  style="
    display: none;
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background-color: rgba(58, 56, 56, 0.9);
    z-index: 1000;
    justify-content: center;
    align-items: center;
    opacity: 0;
    transition: opacity 0.3s ease;
  "
  onclick="closeLightbox(event)"
>
<img
    src="/assets/ui_vak.PNG"
    alt="Enlarged screenshot of the Vak.io mobile application interface"
    id="lightbox-image"
    style="
      max-width: 90%;
      max-height: 90%;
      border-radius: 12px;
      transform: scale(0.8);
      transition: transform 0.3s ease;
    "
  />
</div>


## Development

The app was developed by a team of five. I designed the interface and built the Flutter front end, connecting it to the Python back end and Firebase database. The team worked in Agile iterations.

## Stack

- Flutter
- Python
- Firebase
- ML Kit

<script>
  function openLightbox() {
    const box = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-image');
    box.style.display = 'flex';

    // Laisse le temps au DOM d'afficher la div avant d'animer
    requestAnimationFrame(() => {
      box.style.opacity = '1';
      img.style.transform = 'scale(1)';
    });
  }
  function closeLightbox(event) {
      if (event.target.id === 'lightbox') {
        const box = document.getElementById('lightbox');
        const img = document.getElementById('lightbox-image');
        box.style.opacity = '0';
        img.style.transform = 'scale(0.8)';

        // Attendre la fin de la transition pour cacher la lightbox
        setTimeout(() => {
          box.style.display = 'none';
        }, 300);
     }
   }
</script>