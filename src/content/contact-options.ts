// Opciones del formulario: [español, inglés]. El correo te llega siempre en español.
type Option = [es: string, en: string];

const unsure: Option = ['No lo tengo claro', "I'm not sure yet"];

export const areas: { label: Option; categories: Option[] }[] = [
  { label: ['Aplicaciones y sistemas web', 'Web applications and systems'], categories: [
    ['Aplicación web a medida', 'Custom web application'], ['Panel o sistema interno', 'Dashboard or internal system'], ['Tienda en línea', 'Online store'], ['Sitio web o landing', 'Website or landing page'], ['Mejorar algo que ya existe', 'Improve something that exists'], unsure] },
  { label: ['API e integraciones', 'APIs and integrations'], categories: [
    ['Crear una API', 'Build an API'], ['Pagos en línea', 'Online payments'], ['Conectar herramientas entre sí', 'Connect tools with each other'], ['Automatizar un proceso', 'Automate a process'], unsure] },
  { label: ['Bots e inteligencia artificial', 'Bots and artificial intelligence'], categories: [
    ['Bot o asistente', 'Bot or assistant'], ['Automatizar tareas con IA', 'Automate tasks with AI'], ['Añadir IA a un producto', 'Add AI to a product'], unsure] },
  { label: ['Bases de datos', 'Databases'], categories: [
    ['Diseñar una base de datos', 'Design a database'], ['Migrar datos', 'Migrate data'], ['Mejorar el rendimiento', 'Improve performance'], ['Informes y consultas', 'Reports and queries'], unsure] },
  { label: ['Despliegue y mantenimiento', 'Deployment and upkeep'], categories: [
    ['Publicar un proyecto', 'Launch a project'], ['Mantenimiento continuo', 'Ongoing maintenance'], ['Servidores y nube', 'Servers and cloud'], ['Resolver una falla', 'Fix a problem'], unsure] },
  { label: ['Minecraft', 'Minecraft'], categories: [
    ['Plugin nuevo', 'New plugin'], ['Modificar un plugin', 'Change a plugin'], ['Tienda o web del servidor', 'Server store or website'], unsure] },
  { label: ['Otro tema', 'Something else'], categories: [
    ['Oferta de empleo', 'Job offer'], ['Colaboración', 'Collaboration'], ['Otra consulta', 'Another question']] },
];

export const stages: Option[] = [
  ['Es solo una idea', "It's just an idea"], ['Tengo los requisitos o el diseño', 'I have the requirements or the design'], ['Está empezado', "It's under way"], ['Ya funciona y quiero mejorarlo', 'It works and I want to improve it']];

export const timelines: Option[] = [
  ['Lo antes posible', 'As soon as possible'], ['En menos de un mes', 'In less than a month'], ['Entre uno y tres meses', 'In one to three months'], ['En más de tres meses', 'In more than three months'], ['Sin fecha definida', 'No set date']];
