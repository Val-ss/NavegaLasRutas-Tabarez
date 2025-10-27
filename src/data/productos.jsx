const productos = [
  { id: 1,
    nombre: "Campera de abrigo", 
    categoria: "ropa",
    precio: 120 ,
    imagen: "https://i.pinimg.com/1200x/b0/6f/09/b06f09d0f80996780916be71677c3525.jpg"
    },


  { id: 2,
    nombre: "Zapatillas urbanas", 
    categoria: "calzado", 
    precio: 90,
    imagen: "https://i.pinimg.com/1200x/ff/3e/39/ff3e395d846bba6f80c97e26301750c2.jpg"
    },

  { id: 3, 
    nombre: "Pantalón cargo", 
    categoria: "ropa", 
    precio: 100,
    imagen: "https://i.pinimg.com/1200x/1a/07/09/1a0709a3b200330ae50f983e14c9224d.jpg"
    },

  { id: 4, 
    nombre: "Botas", 
    categoria: "calzado", 
    precio: 110,
    imagen:"https://i.pinimg.com/736x/e1/7f/d6/e17fd668ea2fc892058102c8431a47e8.jpg"
    },

    { id: 5, 
    nombre: "Jean", 
    categoria: "ropa", 
    precio: 110,
    imagen:"https://i.pinimg.com/1200x/6c/22/94/6c229431bc4ba9e5797f94a29d3e96d8.jpg"
    },

    { id: 6, 
    nombre: "Chaqueta bomber", 
    categoria:  "ropa", 
    precio: 190,
    imagen:"https://i.pinimg.com/1200x/6a/5c/77/6a5c77a8eb6b319c766f0864548dd9d8.jpg"
    },

    { id: 7, 
    nombre: "Zapatillas", 
    categoria: "calzado", 
    precio: 180,
    imagen:"https://i.pinimg.com/1200x/41/96/fb/4196fbc9fbeca4641456e3b44ae471c6.jpg"
    },

    { id: 8, 
    nombre: "Sandalias", 
    categoria: "calzado", 
    precio: 140,
    imagen:"https://i.pinimg.com/1200x/66/54/a6/6654a6caf609dc5a9f7e98d9a6b9c63e.jpg"
    },

    { id: 9, 
    nombre: "Falda", 
    categoria: "ropa", 
    precio: 100,
    imagen:"https://i.pinimg.com/1200x/2a/36/72/2a36724946c8fb87edc8a5c11f799b12.jpg"
    },

    { id: 10, 
    nombre: "Top", 
    categoria: "ropa", 
    precio: 100,
    imagen:"https://i.pinimg.com/1200x/17/71/6b/17716bd126072692944f19feab0e1c69.jpg"
    },

    { id: 11, 
    nombre: "Falda beige", 
    categoria: "ropa", 
    precio: 50,
    imagen:"https://i.pinimg.com/1200x/3c/94/5c/3c945c5db0bb3032b03caeca2659a46a.jpg"
    },

    { id: 12, 
    nombre: "Top Dorado", 
    categoria: "ropa", 
    precio: 80,
    imagen:"https://i.pinimg.com/1200x/b8/7a/ae/b87aaefbe7a33242833ddeee5cd5925f.jpg"
    },

    { id: 13, 
    nombre: "Chaleco", 
    categoria: "ropa", 
    precio: 120,
    imagen:"https://i.pinimg.com/1200x/bf/71/71/bf71711d314566f7ae441850634ae6a0.jpg"
    },

    { id: 14, 
    nombre: "Short", 
    categoria: "ropa", 
    precio: 100,
    imagen:"https://i.pinimg.com/1200x/3b/4a/53/3b4a5320f0f6be72ad61feddd49c9426.jpg"
    },
];


const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(productos);
    }, 1000);
  });
};

export default getProducts;
