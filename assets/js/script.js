const propiedadesVenta = [
  {
    id: 0,
    imagen:
      "https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg",
    titulo: "Apartamento de lujo en zona exclusiva",
    descripcion:
      "Este apartamento de lujo está ubicado en una exclusiva zona residencial",
    direccion: "123 Luxury Lane, Prestige Suburb, CA 45678",
    habitaciones: 4,
    banios: 4,
    precio: 5000,
    fumar: false,
    mascotas: false,
    seAlquila: false,
    seVende: true,
  },

  {
    id: 1,
    imagen:
      "https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg",
    titulo: "Apartamento acogedor en la montaña",
    descripcion:
      "Este apartamento acogedor está situado en lo alto de una montaña con impresionantes vistas",
    direccion: "789 Mountain Road, Summit Peaks, CA 23456",
    habitaciones: 2,
    banios: 1,
    precio: 1200,
    fumar: true,
    mascotas: true,
    seAlquila: false,
    seVende: true,
  },

  {
    id: 2,
    imagen:
      "https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg",
    titulo: "Penthouse de lujo con terraza panorámica",
    descripcion:
      "Este penthouse de lujo ofrece una terraza panorámica con vistas espectaculares",
    direccion: "567 Skyline Avenue, Skyview City, CA 56789",
    habitaciones: 3,
    banios: 3,
    precio: 4500,
    fumar: false,
    mascotas: true,
    seAlquila: false,
    seVende: true,
  },
];

const propiedadesAlquiler = [
  {
    id: 3,
    imagen:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YXBhcnRtZW50fGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=700&q=60",
    titulo: "Apartamento en el centro de la ciudad",
    descripcion:
      "Este apartamento de 2 habitaciones está ubicado en el corazón de la ciudad, cerca de todo.",
    direccion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    banios: 2,
    precio: 2000,
    fumar: false,
    mascotas: true,
    seAlquila: true,
    seVende: false,
  },

  {
    id: 4,
    imagen:
      "https://images.unsplash.com/photo-1669071192880-0a94316e6e09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    titulo: "Apartamento luminoso con vista al mar",
    descripcion:
      "Este hermoso apartamento ofrece una vista impresionante al mar.",
    direccion: "456 Ocean Avenue, Seaside Town, CA 56789",
    habitaciones: 3,
    banios: 3,
    precio: 2500,
    fumar: true,
    mascotas: true,
    seAlquila: true,
    seVende: false,
  },

  {
    id: 5,
    imagen:
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNvbmRvfGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=1000&q=60",
    titulo: "Condominio moderno en zona residencial",
    descripcion:
      "Este elegante condominio moderno está ubicado en una tranquila zona residencial.",
    direccion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    banios: 2,
    precio: 2200,
    fumar: false,
    mascotas: false,
    seAlquila: true,
    seVende: false,
  },
];



const ventaSection = document.getElementById('propiedades_venta');

if (ventaSection) {
  for (let propiedad of propiedadesVenta) {
    if (propiedad.seVende) {
      const propiedadTemplate = `<div class="card">
              <img
                src=${propiedad.imagen}
                class="card-img-top"
                alt="Imagen del departamento"
              />
              <div class="card-body">
                <h5 class="card-title">
                  ${propiedad.titulo}
                </h5>
                <p class="card-text">
                  ${propiedad.descripcion}
                </p>
                <p>
                  <i class="fas fa-map-marker-alt"></i> 
                  ${propiedad.direccion}
                </p>
                <p>
                  <i class="fas fa-bed"></i>${propiedad.habitaciones}<span>Habitaciones</span> <span>|</span> 
                  <i class="fas fa-bath"></i> ${propiedad.banios}<span>Baños</span> <span>|</span>
                </p>
                <p><i class="fas fa-dollar-sign"></i>${propiedad.precio}</p>
                <p class="${propiedad.fumar ? 'text-success' : 'text-danger'}">
  <i class="${propiedad.fumar ? 'fas fa-smoking' : 'fas fa-smoking-ban'}"></i>
  ${propiedad.fumar ? 'Permitido fumar' : 'No se permite fumar'}
</p>

<p class="${propiedad.mascotas ? 'text-success' : 'text-danger'}">
  <i class="${propiedad.mascotas ? 'fas fa-paw' : 'fas fa-ban'}"></i>
  ${propiedad.mascotas ? 'Mascotas permitidas' : 'No se permiten mascotas'}
</p>
              </div>
            </div>
`;
      ventaSection.innerHTML += propiedadTemplate;
    }
  }
}





const alquilerSection = document.getElementById('propiedades_alquiler');

if (alquilerSection) {
  for (let alquiler of propiedadesAlquiler) {
    if (alquiler.seAlquila) {
      const propiedadTemplate = `<div class="card">
              <img src=${alquiler.imagen} class="card-img-top" alt="Imagen del departamento"/>
              <div class="card-body">
                <h5 class="card-title">${alquiler.titulo}</h5>
                <p class="card-text">${alquiler.descripcion}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${alquiler.direccion}</p>
                <p><i class="fas fa-bed"></i>${alquiler.habitaciones} Habitaciones | 
                   <i class="fas fa-bath"></i>${alquiler.banios} Baños</p>
                <p><i class="fas fa-dollar-sign"></i>${alquiler.precio}</p>
                <p class="${alquiler.fumar ? 'text-success' : 'text-danger'}">
  <i class="${alquiler.fumar ? 'fas fa-smoking' : 'fas fa-smoking-ban'}"></i>
  ${alquiler.fumar ? 'Permitido fumar' : 'No se permite fumar'}
</p>

<p class="${alquiler.mascotas ? 'text-success' : 'text-danger'}">
  <i class="${alquiler.mascotas ? 'fas fa-paw' : 'fas fa-ban'}"></i>
  ${alquiler.mascotas ? 'Mascotas permitidas' : 'No se permiten mascotas'}
</p>
              </div>
            </div>`;
      alquilerSection.innerHTML += propiedadTemplate;
    }
  }
}



