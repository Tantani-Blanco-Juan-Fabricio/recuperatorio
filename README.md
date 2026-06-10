# Sistema de Clasificación de Evidencias FANI (Fenómenos Aéreos No Identificados)

Este proyecto consiste en una aplicación web interactiva desarrollada para el **Examen Recuperatorio de Programación Web I**. El sistema emula una plataforma gubernamental táctica y confidencial encargada de recopilar, evaluar y clasificar reportes de avistamientos de OVNIs/FANI, determinando un índice automatizado de confiabilidad basándose en criterios multimedia, testimoniales y científicos.

## 🛸 Funcionalidades Principales

1. **Simulador de Clasificación Técnico**: Un formulario optimizado para la captura estructurada de datos esenciales de un expediente (Nombre del reporte, ubicación, volumen de testigos, evidencias multimedia y descarte científico).
2. **Validación Semántica Estricta**: Control manual mediante JavaScript que impide el envío de datos incompletos o erróneos, mostrando alertas integradas y dinámicas de color rojo (`#ff5555`) en la interfaz sin interrumpir la experiencia.
3. **Cálculo de Confiabilidad en Tiempo Real**: Algoritmo que procesa una matriz de ponderación paramétrica basada en los datos ingresados:
   - **Evidencia en Video**: +3 puntos.
   - **Evidencia Fotográfica (Imagen)**: +2 puntos.
   - **Detección por Radar Oficial**: +4 puntos.
   - **Densidad de Testigos**: +2 puntos si se registran más de 3 testigos.
   - **Ausencia de Explicación Científica**: +3 puntos.
4. **Renderizado Dinámico del DOM**: Los resultados no requieren recargar el navegador; se procesan e inyectan directamente al pie del panel con colores y clasificaciones personalizadas según el rango:
   - **0 a 4 puntos**: Evidencia Débil (Alerta Roja).
   - **5 a 8 puntos**: Evidencia Moderada (Alerta Naranja).
   - **9 o más puntos**: Evidencia Fuerte (Alerta Verde Táctica).
5. **Restablecimiento Completo**: El botón "Reiniciar" limpia tanto los campos del formulario como las alertas previas y oculta el bloque de resultados.

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructuración semántica limpia utilizando componentes modernos (`<header>`, `<main>`, `<section>`, `<form>`, `<footer()`).
- **CSS3**: Diseño personalizado inspirado en interfaces tácticas y de radar (paleta oscura con contrastes verde neón `#3cf13c`), diseño de campos en rejillas (*flexbox*) y adaptabilidad garantizada para dispositivos móviles mediante *Media Queries*.
- **JavaScript (ES6+)**: Manipulación del árbol DOM, captura de eventos nativos (`submit`, `click`), lógica condicional algorítmica y control preventivo de errores.

## 📁 Estructura de Carpetas

El proyecto mantiene la organización jerárquica estricta solicitada para la entrega académica:

proyecto-recuperatorio-ovni/
│
├── index.html          # Interfaz principal de la aplicación
├── README.md           # Documentación del sistema (este archivo)
│
├── css/
│   └── estilos.css     # Estilos tácticos, diseño responsivo y alertas
│
├── js/
│   └── script.js       # Validación, lógica de cálculo y control del DOM
│
└── img/                # Recursos gráficos integrados en la interfaz
    ├── logo-departamento.svg   # Logotipo oficial vectorizado
    ├── iconos-rastreo.png      # Sensores multimedia decorativos
    ├── siluetas-ovnis.png      # Tipos de objetos registrados
    └── sello-clasificado.png   # Sello circular de archivo secreto