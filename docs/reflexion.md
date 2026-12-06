# Reflexión — Proyecto Control de Stock

1. Para este proyecto elegí desarrollar una aplicación de control de stock (opción B).
2. Yo definí las funcionalidades principales y los requisitos que debía cumplir la aplicación.
3. También decidí trabajar con MongoDB, Mongoose, Node.js, Express y React.
4. Organicé el trabajo en historias de usuario y fui avanzando por etapas.
5. Utilicé Cline integrado en VS Code, con el modelo NVIDIA Nemotron 3.5 Super VL, como asistente de programación.
6. La herramienta propuso implementaciones de código a partir de las instrucciones que le proporcioné.
7. Yo revisé las propuestas y establecí qué archivos podían modificarse y qué requisitos debían respetarse.
8. Una dificultad apareció al conectar la página de alertas con la respuesta de la API.
9. Inicialmente se utilizaba la respuesta completa como si fuera directamente una lista de productos.
10. Al revisar el formato de respuesta del backend, advertí que los datos estaban dentro de la propiedad `data`.
11. Por eso solicité corregir la asignación para utilizar `respuesta.data`.
12. El prompt que mejor funcionó fue el de implementación de `VentaForm.jsx`.
13. Fue efectivo porque indiqué un único archivo, enumeré los cambios necesarios y establecí restricciones claras.
14. También pedí conservar los estilos y no modificar otros archivos.
15. Esto permitió revisar el resultado de manera concreta y comprobar cada requisito.
16. Si comenzara nuevamente, organizaría desde el principio las evidencias del proceso.
17. También definiría con anticipación los prompts principales y los criterios para revisar cada implementación.
18. Procuraría incorporar las pruebas desde las primeras etapas y registrar sus resultados.
19. Además, utilizaría desde el comienzo la herramienta de IA solicitada específicamente por la consigna.
20. Este proyecto me permitió comprender la importancia de revisar el código generado y no aceptar automáticamente todas las propuestas de una IA.