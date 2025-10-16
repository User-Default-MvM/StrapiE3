import { factories } from '@strapi/strapi';
import axios from 'axios';

export default factories.createCoreController('api::version.version', ({ strapi }) => ({
    async newVersion(ctx) {
        try {
            const { Name, Motor, Transmision, FK_modelo } = ctx.request.body;
            console.log("Obteniendo la informacion de cuerpo")
            const token = ctx.request.headers.authorization?.split(" ")[1];

            // Validar que todos los campos estén presentes
            if (!FK_modelo) {
                return ctx.badRequest("Error: El modelo es obligatorio");
            }
            if (!Name || !Motor || !Transmision) {
                return ctx.badRequest("Error: Todos los campos son obligatorios");
            }

            // Consultar si el modelo existe
            const infoModelo = await axios.get('http://127.0.0.1:1337/api/modelos', {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });

            const modelos = infoModelo.data.data;
            const modeloExistente = modelos.some(modelo => modelo.documentId === FK_modelo);

            if (!modeloExistente) {
                return ctx.badRequest("Error: El modelo no existe");
            }

            const infoVersion = await axios.get("http://127.0.0.1:1337/api/versiones?populate=*",{
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });

            const versiones = infoVersion.data.data
            console.log( versiones)
            const versionExistente = versiones.some(version =>
                version.Name === Name &&
                version.Motor === Motor &&
                version.Transmision === Transmision &&
                version.FK_modelo.documentId === FK_modelo
            );
            

            if(versionExistente){
                return ctx.badRequest("Error: Esta version ya existe");
            }
        
            // Crear la nueva versión
            const data = {
                data: { Name, Motor, Transmision, FK_modelo }
            };

            const newVersion = await axios.post("http://127.0.0.1:1337/api/versiones", data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });

            return ctx.send({ message: "Versión creada exitosamente", data: newVersion.data });

        } catch (error) {
            console.error(error);
            return ctx.internalServerError("Ocurrió un error al crear la versión");
        }
    }
}));

