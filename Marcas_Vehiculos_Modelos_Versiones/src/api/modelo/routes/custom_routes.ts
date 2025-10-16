console.log(': Cargando rutos paersonalizadas')
export default[
    {
        method: 'POST',
        path: '/api/modelos/new-Modelo',
        handler: 'api::modelo.modelo.newModelo',
        config: {
            auth: false
        }
    }
]