console.log(': Cargando rutos paersonalizadas de versiones')
export default[
    {
        method: 'POST',
        path: '/api/versiones/new-Version',
        handler: 'api::version.version.newVersion',
        config: {
            auth: false
        }
    }
]