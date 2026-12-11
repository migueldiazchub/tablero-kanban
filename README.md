# Memoria

Este repositorio es una aplicación web para gestionar tareas en formato kanban, con una estética inspirada en un tablón de madera donde pegar post-its.

## Tecnologías

- HTML y CSS puros para el contenido y los estilos.
- JavaScript para el frontend, incluyendo la biblioteca SortableJS para las funciones de drag and drop de las notas.
- PHP para el backend, gestionando los datos en el entorno local mediante archivos JSON
- Docker para el despliegue con PHP y Apache

## Funciones principales

Al entrar en la página, la primera pantalla permite registrar un nuevo usuario o iniciar sesión a uno existente.  
Un usuario puede crear un nuevo proyecto o entrar en uno existente.

Dentro de un proyecto, hay un tablero con cuatro secciones correspondientes a los estados de una tarea.  

> Secciones de un tablero: Idea | To do | Doing | Done

El usuario puede crear una nueva nota. Esta puede tener subtareas con casillas que se pueden marcar para medir el proceso de la tarea.

El propietario del proyecto puede mover la nota de sección en cualquier momento o borrarla del todo.

También puede invitar a otros usuarios mediante sus nombres. Los invitados pueden entrar en el proyecto para ver el tablón y marcar 
o desmarcar las subtareas en las notas, pero no pueden mover una nota a una sección distinta.

Cada cambio de estado guarda los datos de forma persistente, pero solo en el entorno local.

## Diagrama de clases

Esto no es exactamente un diagrama de clases, sino un modelo para representar los datos y las acciones que existen en la aplicación.

<img width="488" height="427" alt="diagrama-kanban" src="https://github.com/user-attachments/assets/d89abb8a-9122-436d-9c6d-0ca62511dd83" />

## Problemas, desafíos o imperfecciones

### Solucionados

**Separación de frontend y backend**  
El proyecto usa dos lenguajes que deben poder comunicarse entre ellos y el entorno de servidor no debería estar expuesto al cliente.  
**Soluciones:** PHP carga los datos necesarios y los devuelve, incluyendo el html que muestra la página. Las funciones de JavaScript controlan
la interacción con la interfaz y leen los datos en ella. Cuando es necesario hacer una operación de servidor, hay funciones de JavaScript que 
envían peticiones HTTP mediante su API de fetch a los archivos de PHP correspondientes a dicha operación.
Así, se comunican entre ellos y hay una separación entre los dos entornos.

**Gestión de datos**   
Los datos tienen que estar organizados, deben persistir entre sesiones y los cambios de estado tienen que modificarlos.  
**Soluciones:** Los datos se guardan en varios archivos JSON: uno para los usuarios, otro para una lista de los proyectos y
una carpeta donde se guardan los datos de cada proyecto en archivos separados, con una nomenclatura definida para poder leer las 
rutas y crear nuevos archivos.  
Los archivos pueden ser leídos directamente por PHP y JavaScript puede hacer una petición para recibir su contenido. En el archivo de JavaScript
hay un evento personalizado que se dispara cuando hay un cambio de estado en el proyecto, llamando a una función que lee todos los datos de tareas
en el tablón y los envía en una petición POST a PHP.
**Mejoras posibles:** Conectar con una base de datos real para poder usar la aplicación sin acceso al repositorio.

**Modales/Pop-ups**  
Las interacciones para añadir tareas, invitados o crear proyectos se hacen a través de menús interactivos. Tienen que ocultarse cuando no se usen
y aparecer, destacando sobre el fondo, cuando el usuario los necesite.  
**Soluciones:** La solución escogida es crear la estructura de los menús en HTML y darles por defecto una clase que los esconde. Mediante eventos
de JavaScript, la clase puede quitarse para que aparezcan, además de aplicar otra que haga el fondo borroso.  
Esta solución tiene algunos problemas:

- Cada modal tiene sus propias funciones para aparecer y desaparecer cuando sería mejor tener una función reutilizable.
- Hay conflictos para quitar las interacciones del fondo mientras un modal está abierto, permitiendo abrir otro por encima.
- La parte de html es más grande de lo que debería y es más complicada de navegar para el desarrollo.

**Mejoras posibles:** Se pueden crear plantillas mediante la etiqueta `<template>` de HTML para normalizar las funciones de desplegar los modales y para
tener un HTML mejor organizado.

**Invitaciones a un proyecto**  
Esta es probablemente la operación más complicada del proyecto. Un propietario debe poder ver quiénes están invitados en su proyecto, añadir a un invitado 
nuevo que exista y quitar invitados no deseados.  
**Soluciones:** El JSON con la lista de proyectos incluye un array dentro de cada uno donde se guardan los nombres de invitados. JavaScript recoge el 
nombre del invitado escrito, el nombre del proyecto y el nombre de su propietario y lo envía en una petición POST. El archivo PHP encargado de la operación 
comprueba que el invitado no sea el propietario, que el invitado existe en el JSON con los usuarios, que no esté en la lista de invitados del proyecto y 
por si acaso, que el proyecto existe.

### Sin solucionar

**Creación de tareas**  
La creación funciona correctamente, pero el método es un poco torpe e incómodo para el desarrollo, ya que consiste en crear elementos HTML uno a uno para
componer todas las partes de una nota.  
**Posible solución:** Crear una plantilla con la etiqueta `<template>` ya mencionada y clonarla.

**Un invitado puede borrar tareas**  
Esta acción parece incoherente con el planteamiento y las intenciones de la aplicación. Se debe al problema anterior de la creación de tareas, ya que el método
añade el botón de borrar sin distinguir entre propietarios o invitados. El control de si un usuario es propietario o no se hace mediante una variable de sesión
de PHP que es complicada de pasar a JavaScript en este contexto.  
**Posible solución:** No hay ideas concretas, pero una posibilidad es pasar la variable de sesión a una plantilla de tarea que pueda ser leída del DOM por 
JavaScript.

**Hay poco feedback**  
Muchos casos de error se contemplan y se reflejan en el código, pero no muestran un feedback visual, por ejemplo mediante una alerta que explique qué ha ido mal.  
Otro caso de falta de feedback es al recibir invitaciones. Un usuario no sabría que ha sido invitado a un proyecto hasta que vea un cambio en su lista de proyectos
disponibles. Si la lista fuese muy larga esto podría ser un problema grande.
**Posible solución:** Una vez más, mediante `<template>`. Se podría crear una plantilla para una alerta, crear un nuevo evento que se dispara al recibir
un error (entre ellos excepciones devueltas por PHP) y que use una función reutilizable para mostrar la alerta con su respectivo mensaje de error.  
Para el feedback de las invitaciones no hay ideas concretas. Podría ser más fácil de gestionar si hubiese un estado intermedio en el que el invitado tuviese que
aceptar o rechazar.

**El filtro borroso no se aplica a la imagen de fondo**  
Es un detalle menor, pero por la manera en la que están aplicados los estilos, aplicar el filtro al fondo también lo aplicaría a los modales.

**Deficiencias en la interfaz**  
La interfaz no es responsive y los colores no están implementados de una forma profesional (no afecta a la aplicación en sí pero complicaría un posible desarrollo
a futuro).
