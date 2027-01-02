import brainboostClient from '../assets/img/brainboostclient.jpg'
import brainboostServer from '../assets/img/brainboostserver.jpg'
import cajaRegistradora from '../assets/img/cajaregistradora.jpg'
import portfolio from '../assets/img/portfolio.png'

import java from '../assets/img/java.svg'
import csharp from '../assets/img/csharp.png'
import kotlin from '../assets/img/kotlin.png'
import html from '../assets/img/html5.png'
import css from '../assets/img/css.png'
import javascript from '../assets/img/javascript.png'
import nodejs from '../assets/img/nodejs.png'
import expressjs from '../assets/img/expressjs.svg'
import reactt from '../assets/img/react.png'
import python from '../assets/img/python.png'
import sqlserver from '../assets/img/sqlserver.png'
import mongodb from '../assets/img/mongodb.png'
import git from '../assets/img/git.png'
import github from '../assets/img/github.png'
import postman from '../assets/img/postman.png'

import openwebinarslogo from '../assets/img/openwebinars_logo.jpg'
import saplogo from '../assets/img/sap_logo.jpg'
import dgtlogo from '../assets/img/dgt_logo.jpg'
import caplogo from '../assets/img/logoCap.png'
import uipathlogo from '../assets/img/uipathlogo.png'

export const education = [
    {
        "title": "CFGS Desarrollo de Aplicaciones Web",
        "school": "CIFP La Laboral",
        "duration": "Sept. 2025 - Actualidad"
    },
    {
        "title": "Formación NIO en Ciberseguridad",
        "school": "Escola Universitaria Politecnica de Mataro (Tecnocampus)",
        "duration": "Sept. 2025 - Dic. 2025"
    },
    {
        "title": "CFGS Desarrollo de Aplicaciones Multiplataforma",
        "school": "IES Número 1",
        "duration": "Sept. 2023 - Jun. 2025"
    },
    {
        "title": "Bachillerato",
        "school": "IES Montevil",
        "duration": "Sept. 2021 - Jun. 2023"
    }
];

export const experience = [
    {
        "title": "Desarrollador ABAP Junior",
        "company": "Lutech - Sapimsa",
        "duration": "Feb. 2026 - Actualidad",
        "function-items": [
            "Desarrollador SAP ABAP con sólida formación en lógica de programación y desarrollo de objetos en entornos SAP ECC y S/4HANA",
            "Participo en la creación de evolutivos, mantenimiento de programas y adaptación de códigos a nuevos entornos y requisitos SAP",
            "Tech Stack: ABAP, ABAP OO, Smartforms, SQL, SAP GUI"
        ]
    },
    {
        "title": "Estudiante en prácticas",
        "company": "Capgemini",
        "duration": "Abr. 2025 - Jun. 2025",
        "function-items": [
            "Desarrollo ABAP y ABAP OO: Creación de programas de prueba, ejercitación en lógica de negocio y programación orientada a objetos",
            "Diccionario de Datos (SE11): Creación y gestión de objetos de base de datos, tablas transparentes, estructuras y ayudas de búsqueda",
            "Consultas & Acceso a Datos: Prácticas de extracción y manipulación de datos mediante Open SQL",
            "Reportes ALV: Desarrollo de ejercicios prácticos para la visualización de datos mediante ALV (ABAP List Viewer) modernos",
            "Bootcamp de formación complementaria: Capacitación introductoria en ABAP, desarrollo de interfaces con SAP UI5 y conceptos fundamentales de SAP BTP"
        ]
    }
];

export const projects = [
    {
        "image": portfolio,
        "name": "Portfolio - React + Vite",
        "text": "Portfolio personal desarrollado con React + Vite para mostrar proyectos, experiencia, educación y habilidades de forma clara y moderna. Incluye secciones dinámicas, diseño responsive y un formulario de contacto integrado y funcional. El objetivo es presentar mi perfil como desarrollador de forma profesional y accesible.",
        "tecnologies": [
            "React",
            "Vite",
            "JavaScript"
        ],
        "url": "https://github.com/Asierrl1110/miportfolioonline"
    },
    {
        "image": brainboostClient,
        "name": "Brainboost Client",
        "text": "Brainboost es una aplicación de estudio de flashcards, su objetivo es ayudar a los distintos usuarios de la aplicación para la memorización y aprendizaje de una forma más rápida de conceptos clave.",
        "tecnologies": [
            "Kotlin",
            "XML",
            "SQLite"
        ],
        "url": "https://github.com/Asierrl1110/BrainboostClient"
    },
    {
        "image": brainboostServer,
        "name": "Brainboost Server",
        "text": "Brainboost es una aplicación de estudio de flashcards, su objetivo es ayudar a los distintos usuarios de la aplicación para la memorización y aprendizaje de una forma más rápida de conceptos clave.",
        "tecnologies": [
            "Java",
            "JavaSwing",
            "SQL Server"
        ],
        "url": "https://github.com/Asierrl1110/BrainboostServer"
    },
    {
        "image": cajaRegistradora,
        "name": "Caja Registradora",
        "text": "Consiste en una simulación de una caja registradora de supermercado, permitiendo la gestión de usuarios y productos, la realización de ventas y la generación de tickets en formato TXT y CSV.",
        "tecnologies": [
            "Java",
            "JavaSwing",
            "JavaHelp"
        ],
        "url": "https://github.com/Asierrl1110/CajaRegistradoraDESIN"
    }
]

export const certifications = [
    {
        "name": "CRUD con Spring Boot, Spring Data JPA y Thymeleaf",
        "organization": "OpenWebinars",
        "expedition_date": "Dic. 2026",
        "expiration_date": null,
        "logo": openwebinarslogo,
        "url": "https://openwebinars.net/cert/wlcV"
    },
    {
        "name": "Introducción a Thymeleaf",
        "organization": "OpenWebinars",
        "expedition_date": "Dic. 2026",
        "expiration_date": null,
        "logo": openwebinarslogo,
        "url": "https://openwebinars.net/cert/XVAU"
    },
    {
        "name": "Máquinas de estado en Studio",
        "organization": "UiPath",
        "expedition_date": "Sept. 2026",
        "expiration_date": null,
        "logo": uipathlogo,
        "url": "/certificaciones/MaquinasDeEstadoEnStudio.pdf"
    },
    {
        "name": "Trabajando con archivos y carpetas locales en Studio",
        "organization": "UiPath",
        "expedition_date": "Sept. 2026",
        "expiration_date": null,
        "logo": uipathlogo,
        "url": "/certificaciones/TrabajandoConArchivosYCarpetasLocalesEnStudio.pdf"
    },
    {
        "name": "RPA Developer Foundation - Spanish",
        "organization": "UiPath",
        "expedition_date": "Ago. 2026",
        "expiration_date": null,
        "logo": uipathlogo,
        "url": "/certificaciones/RPADeveloperFoundationSpanish.pdf"
    },
    {
        "name": "Introducción a la Automatización de Procesos con UiPath: Despegando en RPA",
        "organization": "OpenWebinars",
        "expedition_date": "Ago. 2026",
        "expiration_date": null,
        "logo": openwebinarslogo,
        "url": "https://openwebinars.net/cert/h1PG"
    },
    {
        "name": "Introducción a la Inteligencia Artificial en Entornos Microsoft Copilot",
        "organization": "OpenWebinars",
        "expedition_date": "May. 2026",
        "expiration_date": null,
        "logo": openwebinarslogo,
        "url": "https://openwebinars.net/cert/roew"
    },
    {
        "name": "Getting Started with Creating an SAP Fiori Elements App Based on an OData V4 RAP Service - Course Completion",
        "organization": "SAP",
        "expedition_date": "Abr. 2026",
        "expiration_date": null,
        "logo": saplogo,
        "url": "https://badger.learning.sap.com/verify/xopof-vytis-ludar-binyp-kesed"
    },
    {
        "name": "Developing an SAP Fiori Elements App Based on a CAP OData V4 Service - Course Completion",
        "organization": "SAP",
        "expedition_date": "Abr. 2026",
        "expiration_date": null,
        "logo": saplogo,
        "url": "https://badger.learning.sap.com/verify/xehur-bupab-navur-kefav-milol"
    },
    {
        "name": "Learning Basic ABAP Programming",
        "organization": "SAP",
        "expedition_date": "Mar. 2026",
        "expiration_date": null,
        "logo": saplogo,
        "url": "https://badger.learning.sap.com/verify/xohum-vypog-basig-cydop-hohaf"
    },
    {
        "name": "Developing UIs with SAPUI5 - Course Completion",
        "organization": "SAP",
        "expedition_date": "Abr. 2026",
        "expiration_date": null,
        "logo": saplogo,
        "url": "https://badger.learning.sap.com/verify/xovyf-napen-recur-sykoc-lapyg"
    },
    {
        "name": "Fundamentos de Spring Boot",
        "organization": "OpenWebinars",
        "expedition_date": "Jul. 2025",
        "expiration_date": null,
        "logo": openwebinarslogo,
        "url": "https://openwebinars.net/cert/m7Ts"
    },
    {
        "name": "Crea tu primera API Rest con Spring Boot",
        "organization": "OpenWebinars",
        "expedition_date": "Jul. 2025",
        "expiration_date": null,
        "logo": openwebinarslogo,
        "url": "https://openwebinars.net/cert/Pb9G"
    },
    {
        "name": "Introducción a Spring Framework",
        "organization": "OpenWebinars",
        "expedition_date": "Jul. 2025",
        "expiration_date": null,
        "logo": openwebinarslogo,
        "url": "https://openwebinars.net/cert/mqS8"
    },
    {
        "name": "Python desde cero",
        "organization": "OpenWebinars",
        "expedition_date": "Jul. 2025",
        "expiration_date": null,
        "logo": openwebinarslogo,
        "url": "https://openwebinars.net/cert/UonD"
    },
    {
        "name": "React: Ampliando conceptos",
        "organization": "OpenWebinars",
        "expedition_date": "Jul. 2025",
        "expiration_date": null,
        "logo": openwebinarslogo,
        "url": "https://openwebinars.net/cert/QtxR"
    },
    {
        "name": "Fundamentos de React",
        "organization": "OpenWebinars",
        "expedition_date": "Jun. 2025",
        "expiration_date": null,
        "logo": openwebinarslogo,
        "url": "https://openwebinars.net/cert/pnZB"
    },
    {
        "name": "Curso Crea un API Rest con Node JS y Express: JWT y ficheros",
        "organization": "OpenWebinars",
        "logo": openwebinarslogo,
        "expedition_date": "Jun. 2025",
        "expiration_date": null,
        "url": "https://openwebinars.net/cert/8GUu"
    },
    {
        "name": "Curso Crea un API Rest con Node JS y Express: Endpoint con Rest",
        "organization": "OpenWebinars",
        "logo": openwebinarslogo,
        "expedition_date": "Jun. 2025",
        "expiration_date": null,
        "url": "https://openwebinars.net/cert/AAmS"
    },
    {
        "name": "Bootcamp SAP ABAP, UI5 y BTP",
        "organization": "Capgemini",
        "logo": caplogo,
        "expedition_date": "Jun. 2025",
        "expiration_date": null,
        "url": null
    },
    {
        "name": "Permiso B",
        "organization": "Dirección general de tráfico",
        "logo": dgtlogo,
        "expedition_date": "Sept. 2024",
        "expiration_date": "Sept. 2034",
        "url": null
    },
    {
        "name": "Curso de MongoDB: Creación y gestión de bases de datos NoSQL",
        "organization": "OpenWebinars",
        "logo": openwebinarslogo,
        "expedition_date": "Feb. 2025",
        "expiration_date": null,
        "url": "https://openwebinars.net/cert/93je"
    },
    {
        "name": "Curso de TypeScript",
        "organization": "OpenWebinars",
        "logo": openwebinarslogo,
        "expedition_date": "Dic. 2024",
        "expiration_date": null,
        "url": "https://openwebinars.net/cert/7rGN"
    },
    {
        "name": "Fundamentos de JavaScript",
        "organization": "OpenWebinars",
        "logo": openwebinarslogo,
        "expedition_date": "Nov. 2024",
        "expiration_date": null,
        "url": "https://openwebinars.net/cert/kFLt"
    },
    {
        "name": "Learning the Basics of ABAP Programming on SAP BTP - Record of Achievement SAP",
        "organization": "SAP",
        "logo": saplogo,
        "expedition_date": "Ene. 2025",
        "expiration_date": null,
        "url": "https://www.credly.com/badges/74c69d11-42a6-4e75-bc58-f2282d0d6eda/linked_in_profile"
    }
]

export const skills = [
    {
        "image": java,
        "name": "Java"
    },
    {
        "image": csharp,
        "name": "C#"
    },
    {
        "image": kotlin,
        "name": "Kotlin"
    },
    {
        "image": html,
        "name": "HTML"
    },
    {
        "image": css,
        "name": "CSS"
    },
    {
        "image": javascript,
        "name": "JavaScript"
    },
    {
        "image": nodejs,
        "name": "Node.js"
    },
    {
        "image": expressjs,
        "name": "Express.js"
    },
    {
        "image": reactt,
        "name": "React"
    },
    {
        "image": python,
        "name": "Python"
    },
    {
        "image": sqlserver,
        "name": "SQL Server"
    },
    {
        "image": mongodb,
        "name": "MongoDB"
    },
    {
        "image": git,
        "name": "Git"
    },
    {
        "image": github,
        "name": "GitHub"
    },
    {
        "image": postman,
        "name": "Postman"
    }
]

export const aboutme = [
    "Soy desarrollador junior de aplicaciones multiplataforma",
    "Día a día aprendiendo nuevas tecnologías con el objetivo de construir aplicaciones eficientes, seguras y atractivas",
    "Recien graduado en DAM y actualmente estudiando DAW, que espero terminarlo en 2027",
    "Actualmente trabajando en Lutech"
]