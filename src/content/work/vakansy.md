---
title: Vakansy — Travel Booking Platform
publishDate: 2022-05-02 00:00:00
img: /assets/vakansy/vakansy-cover.png
img_alt: Vakansy travel booking platform displayed across desktop and mobile interfaces
description: |
  A travel booking platform for accommodation, excursions, and car rentals, with personalised recommendations.
liveUrl: ""
tags:
  - Angular
  - Node.js
  - Spring Boot
  - PostgreSQL
  - UX/UI Design
---

> One place to book accommodation, excursions, and car rentals.

## Project overview

Vakansy brings accommodation, excursions, and car rentals into one booking flow. The project also explored recommendations based on travellers’ preferences.

The interface needed to make these options easy to compare without making the booking process feel crowded.

---

## Project snapshot

- **Product:** Cross-service travel booking platform
- **Industry:** Tourism and travel technology
- **Platforms:** Responsive web application
- **My contribution:** Product design, frontend development, API integration and project coordination
- **Team:** Collaborative academic and development team
- **Core services:** Hotels, excursions and car rentals
- **Architecture:** Angular frontend connected to backend services and PostgreSQL
- **Approach:** User-centred design and Agile development

---

## The challenge

Trip planning can mean switching between separate booking sites. Vakansy grouped those services while keeping the booking path clear:

- too many platforms to compare;
- inconsistent booking experiences;
- repeated entry of personal information;
- poor visibility over the total travel budget;
- limited personalisation;
- difficulty coordinating accommodation, transport and activities.


---

## Product goals

The main goals of the platform were to:

1. Centralise the most important travel services.
2. Reduce the number of steps required to complete a booking.
3. Make destination discovery more intuitive.
4. Improve trust through clear prices and booking information.
5. Offer relevant recommendations without overwhelming the user.
6. Create a responsive experience across desktop, tablet and mobile.
7. Build a technical foundation capable of supporting future services.

---

## Design approach

The interface was designed around three principles:

### Clarity

Travel platforms contain a large amount of information. The layout therefore uses clear visual hierarchy, generous spacing and recognisable booking patterns.

Users can quickly identify:

- the destination;
- the service category;
- the price;
- the availability;
- the rating;
- the primary action.

### Continuity

The different services share the same interaction logic.

Whether the user books a hotel, an excursion or a vehicle, the interface follows a familiar sequence:

1. Search
2. Filter
3. Compare
4. View details
5. Select dates or options
6. Confirm the booking

This consistency reduces the learning curve.

### Confidence

Travel bookings involve dates, payments and personal information.

The experience therefore prioritises:

- transparent pricing;
- clear summaries;
- visible availability;
- reassuring confirmation states;
- readable cancellation information;
- predictable navigation.

---

## Main interface

The main dashboard introduces destinations and services without overwhelming the user.

It gives immediate access to:

- destination search;
- hotel listings;
- excursions;
- car rental;
- personalised recommendations;
- recent searches;
- featured offers.

![Vakansy homepage showing destination search and featured travel services](/assets/vakansy/vakansy-home.png)

---

## Key features

### Unified destination search

The search experience allows users to begin with a destination and then progressively refine their trip.

Filters can include:

- travel dates;
- number of travellers;
- service category;
- budget;
- rating;
- location;
- availability.

The search flow was designed to avoid presenting too many decisions at the beginning.

### Hotel booking

Users can compare hotels using information such as:

- price per night;
- location;
- room availability;
- facilities;
- ratings;
- images;
- cancellation conditions.

![Vakansy hotel search and booking interface](/assets/vakansy/vakansy-hotels.png)

### Excursion discovery

The excursion module helps users find activities based on destination, category and available dates.

Each activity can include:

- duration;
- meeting point;
- price;
- recommended audience;
- available time slots;
- included services;
- booking conditions.

![Vakansy excursion discovery interface](/assets/vakansy/vakansy-excursions.png)

### Car rental

The car rental flow allows users to compare vehicles according to their trip requirements.

Important information includes:

- vehicle category;
- passenger capacity;
- luggage capacity;
- transmission;
- rental duration;
- pickup location;
- total price.

![Vakansy car rental selection interface](/assets/vakansy/vakansy-car-rental.png)

### Booking summary

Before confirmation, users receive a clear summary of their choices.

The summary groups:

- selected service;
- dates;
- travellers;
- options;
- taxes or additional fees;
- total price;
- contact details.

This stage was designed to reduce booking mistakes and increase user confidence.

![Vakansy booking summary and checkout interface](/assets/vakansy/vakansy-checkout.png)

---

## Personalised recommendations

One of the central ideas behind Vakansy was to make travel discovery more relevant.

The recommendation system was designed to suggest content based on signals such as:

- selected destination;
- preferred categories;
- budget range;
- previous searches;
- saved items;
- booking history;
- popularity of services;
- seasonal availability.

Rather than replacing user choice, the recommendation layer supports discovery.

For example, after selecting a hotel, the platform can suggest nearby excursions or suitable car rental options for the same dates.

> The recommendation system was designed as an assistance layer, not as a replacement for user control.

---

## User journey

A typical booking journey follows this sequence:

### 01 — Discover

The user explores destinations, featured offers and recommended services.

### 02 — Search

The user selects a destination, travel dates and service category.

### 03 — Compare

Search results can be filtered and sorted according to price, rating and availability.

### 04 — Review

The user accesses detailed information about the selected service.

### 05 — Book

Dates, travellers and additional options are confirmed.

### 06 — Validate

A complete booking summary is presented before final confirmation.

### 07 — Manage

The user can access upcoming reservations from their account.

---

## Technical architecture

Vakansy was designed around a modular architecture that separates the user interface, business logic and data layer.

### Frontend

The frontend interface was developed with Angular.

Angular was selected to support:

- component-based architecture;
- reusable UI elements;
- structured routing;
- reactive forms;
- state management;
- integration with REST APIs;
- responsive interfaces.

### Backend services

Backend services were designed using Node.js and Java Spring Boot according to the responsibility of each service.

The backend manages operations such as:

- authentication;
- user profiles;
- search requests;
- availability;
- reservations;
- service management;
- recommendation data;
- booking status.

### Database

PostgreSQL was used for structured and relational data.

The database model supports relationships between:

- users;
- destinations;
- hotels;
- rooms;
- excursions;
- vehicles;
- bookings;
- payments;
- reviews;
- saved items.

### API communication

The frontend communicates with backend services through REST APIs.

The API layer was structured around predictable resources and responses to simplify frontend integration and future maintenance.

---

## My contribution

My contribution covered both product and technical responsibilities.

### UX/UI design

I worked on:

- information architecture;
- user flows;
- interface hierarchy;
- responsive layouts;
- reusable components;
- booking interactions;
- feedback and confirmation states.

### Frontend development

I contributed to:

- Angular component development;
- responsive interface implementation;
- forms and validation;
- API consumption;
- navigation and routing;
- loading and error states;
- reusable UI patterns.

### Integration

I helped connect frontend interfaces with the backend services, including:

- search results;
- service details;
- authentication;
- reservations;
- user data;
- booking summaries.

### Coordination

The project required collaboration between design, frontend, backend and database tasks.

I contributed to organising the work into clear stages and ensuring that interfaces remained consistent with technical requirements.

---

## Development process

The project followed an iterative Agile approach.

### Research and definition

We first identified the primary user needs and the services that needed to be centralised.

### Information architecture

The platform structure was organised around four major areas:

- discovery;
- search;
- booking;
- account management.

### Wireframing

Low-fidelity wireframes were used to validate navigation and booking flows before visual development.

### Interface design

The visual system established reusable rules for:

- typography;
- spacing;
- colour;
- cards;
- buttons;
- forms;
- filters;
- status indicators.

### Development

The frontend was divided into reusable Angular components and connected progressively to backend services.

### Testing and refinement

The platform was reviewed across several screen sizes and adjusted to improve:

- readability;
- navigation;
- form completion;
- error prevention;
- booking clarity.

---

## Important UX decisions

### Progressive disclosure

Users do not need to configure every travel service immediately.

Additional options appear progressively as the booking becomes more specific.

### Consistent service cards

Hotels, excursions and vehicles use shared visual patterns while retaining service-specific information.

### Visible system feedback

The interface communicates when content is:

- loading;
- unavailable;
- successfully saved;
- added to a booking;
- confirmed;
- affected by an error.

### Mobile-first interactions

Filters, cards and actions were designed to remain usable on smaller screens.

Primary actions remain easy to reach and essential information is prioritised.

---

## Challenges and solutions

### Managing several service categories

**Challenge:** Hotels, excursions and car rentals require different data.

**Solution:** Shared components were created for common properties, while specialised views handled service-specific information.

### Maintaining a simple interface

**Challenge:** Combining several booking services could make the platform feel complex.

**Solution:** The experience was separated into clear steps and secondary information was revealed progressively.

### Synchronising availability

**Challenge:** Availability can change quickly in a booking platform.

**Solution:** Availability checks were treated as backend-controlled data and refreshed during important booking stages.

### Designing for scalability

**Challenge:** The platform needed to support future additions.

**Solution:** The product was structured around service modules, reusable interfaces and separated backend responsibilities.

---

## Outcome

Vakansy demonstrates the design and development of a multi-service digital platform with a strong focus on usability and technical structure.

The project resulted in:

- a coherent booking experience across several travel services;
- a reusable frontend component system;
- a responsive interface;
- structured backend and database integration;
- a foundation for personalised recommendations;
- a clearer alternative to fragmented travel planning.

The project strengthened my experience in building products where design, frontend development, backend integration and team coordination must work together.

---

## What I learned

This project reinforced several important lessons:

- complex products require strong information architecture;
- consistency reduces cognitive load;
- booking interfaces must prioritise trust;
- technical architecture influences user experience;
- responsive design should be considered from the beginning;
- recommendation systems must remain transparent and useful;
- good collaboration requires clear responsibilities and shared standards.

---

## Future improvements

The platform could be extended with:

- secure online payment;
- real-time provider availability;
- interactive maps;
- multilingual support;
- travel itinerary generation;
- provider dashboards;
- booking notifications;
- loyalty rewards;
- customer support chat;
- improved recommendation models;
- analytics for service providers.

---

## Technology stack

- **Frontend:** Angular, TypeScript, HTML and CSS
- **Backend:** Node.js and Java Spring Boot
- **Database:** PostgreSQL
- **API:** REST
- **Design:** UX research, wireframing and responsive UI design
- **Methodology:** Agile and iterative development