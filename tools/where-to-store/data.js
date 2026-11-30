/* ============================================================
   Datos: ¿Dónde lo guardo? (autonomía — organización del hogar),
   es/en.
   Formato: DATA[locale] = { porRonda, niveles: [{ id, nombre,
     descripcion, estrellas, categorias: string[] (los sitios de
     ese nivel), items: [{ picto, palabra, categoria }] }] }
   'categoria' de cada item debe coincidir con uno de los valores
   de 'categorias' del mismo nivel (Armario/Nevera/Mochila).
   Orden: los items de cada nivel van agrupados por sitio (categoria),
   en el orden de 'categorias'. app.js los recorre en secuencia.
   Progresión (regla 13, un solo cambio por nivel): nivel 1 usa
   objetos muy típicos de cada sitio; nivel 2 mantiene los mismos 3
   sitios y solo cambia a objetos menos evidentes.
   Pictos iguales en ambos idiomas. app.js usa DATA[App.i18n.locale()].
   Para ampliar: añadir items al grupo (sitio) correspondiente de
   ambos idiomas, manteniendo la paridad es/en.
   ============================================================ */
const DATA = {
  es: {
    porRound: 10,
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Objetos muy típicos',
        stars: 1,
        categories: ['Armario', 'Nevera', 'Mochila'],
        items: [
          { picto: '👕', word: 'Camiseta', category: 'Armario' },
          { picto: '👖', word: 'Pantalón', category: 'Armario' },
          { picto: '🧦', word: 'Calcetines', category: 'Armario' },
          { picto: '🧥', word: 'Abrigo', category: 'Armario' },
          { picto: '🧤', word: 'Guantes', category: 'Armario' },
          { picto: '👔', word: 'Camisa', category: 'Armario' },
          { picto: '🥛', word: 'Leche', category: 'Nevera' },
          { picto: '🧀', word: 'Queso', category: 'Nevera' },
          { picto: '🍎', word: 'Manzana', category: 'Nevera' },
          { picto: '🥚', word: 'Huevos', category: 'Nevera' },
          { picto: '🍦', word: 'Yogur', category: 'Nevera' },
          { picto: '🥕', word: 'Zanahorias', category: 'Nevera' },
          { picto: '📓', word: 'Cuaderno', category: 'Mochila' },
          { picto: '✏️', word: 'Lápiz', category: 'Mochila' },
          { picto: '📖', word: 'Libro', category: 'Mochila' },
          { picto: '🖊️', word: 'Estuche', category: 'Mochila' },
          { picto: '✂️', word: 'Tijeras', category: 'Mochila' }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Objetos menos evidentes',
        stars: 2,
        categories: ['Armario', 'Nevera', 'Mochila'],
        items: [
          { picto: '🧣', word: 'Bufanda', category: 'Armario' },
          { picto: '👟', word: 'Zapatillas', category: 'Armario' },
          { picto: '👗', word: 'Vestido', category: 'Armario' },
          { picto: '🧢', word: 'Gorro', category: 'Armario' },
          { picto: '🩳', word: 'Pijama', category: 'Armario' },
          { picto: '🩱', word: 'Bañador', category: 'Armario' },
          { picto: '🧈', word: 'Mantequilla', category: 'Nevera' },
          { picto: '🧃', word: 'Zumo', category: 'Nevera' },
          { picto: '🐟', word: 'Pescado', category: 'Nevera' },
          { picto: '🥓', word: 'Jamón', category: 'Nevera' },
          { picto: '🥗', word: 'Ensalada que ha sobrado', category: 'Nevera' },
          { picto: '🍇', word: 'Uvas', category: 'Nevera' },
          { picto: '📏', word: 'Regla', category: 'Mochila' },
          { picto: '📅', word: 'Agenda', category: 'Mochila' },
          { picto: '🍶', word: 'Botella de agua', category: 'Mochila' },
          { picto: '🧮', word: 'Calculadora', category: 'Mochila' },
          { picto: '🖍️', word: 'Rotuladores', category: 'Mochila' }
        ]
      }
    ]
  },

  en: {
    porRound: 10,
    levels: [
      {
        id: 1,
        name: 'Level 1',
        description: 'Very typical objects',
        stars: 1,
        categories: ['Wardrobe', 'Fridge', 'Backpack'],
        items: [
          { picto: '👕', word: 'T-shirt', category: 'Wardrobe' },
          { picto: '👖', word: 'Trousers', category: 'Wardrobe' },
          { picto: '🧦', word: 'Socks', category: 'Wardrobe' },
          { picto: '🧥', word: 'Coat', category: 'Wardrobe' },
          { picto: '🧤', word: 'Gloves', category: 'Wardrobe' },
          { picto: '👔', word: 'Shirt', category: 'Wardrobe' },
          { picto: '🥛', word: 'Milk', category: 'Fridge' },
          { picto: '🧀', word: 'Cheese', category: 'Fridge' },
          { picto: '🍎', word: 'Apple', category: 'Fridge' },
          { picto: '🥚', word: 'Eggs', category: 'Fridge' },
          { picto: '🍦', word: 'Yoghurt', category: 'Fridge' },
          { picto: '🥕', word: 'Carrots', category: 'Fridge' },
          { picto: '📓', word: 'Notebook', category: 'Backpack' },
          { picto: '✏️', word: 'Pencil', category: 'Backpack' },
          { picto: '📖', word: 'Book', category: 'Backpack' },
          { picto: '🖊️', word: 'Pencil case', category: 'Backpack' },
          { picto: '✂️', word: 'Scissors', category: 'Backpack' }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Less obvious objects',
        stars: 2,
        categories: ['Wardrobe', 'Fridge', 'Backpack'],
        items: [
          { picto: '🧣', word: 'Scarf', category: 'Wardrobe' },
          { picto: '👟', word: 'Trainers', category: 'Wardrobe' },
          { picto: '👗', word: 'Dress', category: 'Wardrobe' },
          { picto: '🧢', word: 'Cap', category: 'Wardrobe' },
          { picto: '🩳', word: 'Pyjamas', category: 'Wardrobe' },
          { picto: '🩱', word: 'Swimsuit', category: 'Wardrobe' },
          { picto: '🧈', word: 'Butter', category: 'Fridge' },
          { picto: '🧃', word: 'Juice', category: 'Fridge' },
          { picto: '🐟', word: 'Fish', category: 'Fridge' },
          { picto: '🥓', word: 'Ham', category: 'Fridge' },
          { picto: '🥗', word: 'Leftover salad', category: 'Fridge' },
          { picto: '🍇', word: 'Grapes', category: 'Fridge' },
          { picto: '📏', word: 'Ruler', category: 'Backpack' },
          { picto: '📅', word: 'Planner', category: 'Backpack' },
          { picto: '🍶', word: 'Water bottle', category: 'Backpack' },
          { picto: '🧮', word: 'Calculator', category: 'Backpack' },
          { picto: '🖍️', word: 'Felt-tip pens', category: 'Backpack' }
        ]
      }
    ]
  }
};
