export interface Proyecto {
  nombre: string;
  descripcion: string;
  aprendizaje: string;
  stack: string[];
  destacado: boolean;
  repo: string;
}

const GH = 'https://github.com/palafox10711';

export const PROYECTOS: Proyecto[] = [
  {
    nombre: 'Sistema Bancario — C#',
    descripcion:
      'Sistema bancario con cuentas, transacciones y validación de tarjetas mediante el algoritmo de Luhn. CRUD completo contra SQL Server.',
    aprendizaje:
      'Modelar un dominio financiero real: integridad de datos, transacciones y lógica de negocio separada del acceso a datos.',
    stack: ['C#', 'SQL Server', 'ADO.NET', 'POO'],
    destacado: true,
    repo: `${GH}/simple-banking-system-csharp`,
  },
  {
    nombre: 'Sistema Bancario — TypeScript',
    descripcion:
      'El mismo sistema bancario, reconstruido desde cero en otro stack: TypeScript, Node.js y PostgreSQL.',
    aprendizaje:
      'Que los conceptos pesan más que el framework: el mismo dominio, dos ecosistemas. Comparar tipado, acceso a datos y estructura entre .NET y Node.',
    stack: ['TypeScript', 'Node.js', 'PostgreSQL'],
    destacado: true,
    repo: `${GH}/simple-banking-system-ts`,
  },
  {
    nombre: 'Simulador de Semáforos',
    descripcion:
      'Simulador de una intersección vial en C#: cada semáforo es una máquina de estados y la intersección coordina la concurrencia entre ellos.',
    aprendizaje:
      'Máquinas de estado y concurrencia: cómo coordinar procesos que corren al mismo tiempo sin que se pisen entre sí.',
    stack: ['C#', 'Máquinas de estado', 'Concurrencia'],
    destacado: false,
    repo: `${GH}/traffic-light-simulator-csharp`,
  },
  {
    nombre: 'Máquina de Café',
    descripcion:
      'Simulador de una máquina expendedora de café en C#: estados, inventario de insumos y manejo de dinero.',
    aprendizaje:
      'Diseño orientado a objetos aplicado: encapsular estado y comportamiento para que el flujo sea imposible de romper desde afuera.',
    stack: ['C#', 'Máquinas de estado', 'POO'],
    destacado: false,
    repo: `${GH}/coffee-machine-csharp`,
  },
];
