---

kanban-plugin: board

---

## Backlog

- [ ] Crear componente flecha de fuerza en hover
	- Dependencias: Componente carga positiva / negativa
- [ ] Crear lienzo con css grid
	- Dependencias: Carga positiva / negativa
	- Descripcion: La idea es que cada celula en el grid tenga el tamaño exacto de la carga. de esa forma, cuando se arrastren hacia el lienzo, se reacomodaran en funcion.
- [ ] Crear sistema de draw and drop
	- Dependencias: Carga postiva / Negativa, Lienzo.
	- Descripcion: sistema que reacomoda en el grid cuando se arrastra una carga del panel inferior hacia el lienzo
- [ ] Crear sistema por comando antes de sistema drag and drop
	- La idea es que al hacer click sobre una carga, se pocisione automaticamente sobre el lienzo. Luego, al poner una segunda o tercera, n, se pregunte por referencias de pocisionamiento (ejemplo; "10px hacia arriba de carga q1)
	- Depencias: Carga positiva / negativa, Lienzo
- [ ] Crear panel inferior de cargas
- [ ] Crear dashboard
- [ ] Crear sistema de lineas de campo
	- Descripcion: la idea es que salgan lineas de campo cuando esten pocisionadas 2 o mas cargas. estas lineas deben calcularse en funcion de donde esten pocisionadas. para ello. quizas es mas facil dejar las pocisiones fijas, antes que hacer el metodo de drag and drop.
	- Depencias: Carga positiva / Negativa


## En curso



## Done

- [x] Crear componente de carga positiva
- [x] Crear componente de carga negativa



***

## Archive

- [ ] Solucion respecto a conexcion
	- Descripcion: Ver como conecto las notas del proyecto del vault, hacia la carpeta repositorio. dado que rsync me fallo espectacularmente. Hacer lluvia de ideas.

%% kanban:settings
```
{"kanban-plugin":"board","list-collapse":[false,false,false]}
```
%%