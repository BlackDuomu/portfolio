---
title: BJUTDog
category: Software engineering
summary: A campus food-ordering app with a HarmonyOS client and a Java backend.
order: 50
stack: [ArkTS, Spring Boot, MySQL]
links:
  - { label: HarmonyOS client on GitHub, url: "https://github.com/BlackDuomu/BJUTDog" }
  - { label: Java service on GitHub, url: "https://github.com/BlackDuomu/BJUTDog_backend" }
workflow:
  - { title: Browse and order, details: "The HarmonyOS client displays menu, cart, and order screens." }
  - { title: Authenticate and serve, details: "The Spring Boot application uses JWT to authenticate requests." }
  - { title: Persist, details: "MySQL stores the core records used by the ordering flows." }
---

## The project

BJUTDog is a campus ordering prototype. The mobile client handles the ordering interface, with a Spring Boot MVC service and MySQL supporting authentication, menu data, and cart operations.

## My contribution

I implemented the HarmonyOS application and Java backend, including JWT authentication, the menu and cart flows, and client–server integration.
