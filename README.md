
Para poder ejecutar el proyecto, es necesario ejecutar el comando npm instal y luego npm run dev.


Este proyecto lo he dividio en tres componentes, una careta lib para la ruta de la api con axios y otrapara los tipos.

Componentes:
 -El componente page principal.
 -Un componente country card.
 -Un componente country info para la ruta dinámica.

Tipos: 
    -CpountryType para los objetos que devuelve la api. No he sabido tipar lenguajes y currencies, por lo que no podrán estar en el ejercicio de la ruta dinámica.

Page Principal:

    Contiene una función que realiza una llamada a la api la cual, dependiendo de si el valor de un input de búsqueda está vacío o no, devuelve una lista completa de países o solo una lista de países filtrados por nombre, el cual se especifica mediante el valor del input. Esta función es llamada dentro de un use effect sin parámetros y guarda el resultdo de la llamada en una variable de estado countries.

    Tras obtener nuestra lista de países, crearemos una lista de country cards a partir de los países contenidos ena esta.

Country Card:
    
    Componente simple que recibe como parámetro un objeto tipo countryType.
    Refleja los datos pedidos en el enunciado a través de este cobjeto. Hay que mencionar que este consiste en un botton en el cual, al hacer click sobre el, te lleva a la ruta dinámica [name], pasandole a la ruta el nombre comun del país.

Cuntry Info: 

    Recibe como parámetro el nombre del país, y lo usa en una función que realiza una llamada a la api solo con el endpoint de buscar por nombre.
    Tras esto, es llamada en un use effect que se actualiza cuando el nombre que se le pasa a la ruta como parámetro cambia.
    Luego los datos se reflejan lamando solo al país de la posición 0 de la respuesta de la api, puesto que es el único que nos interesa.