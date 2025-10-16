/**
 * modelo controller
 */

import { factories } from '@strapi/strapi';
import axios from 'axios';

export default factories.createCoreController('api::modelo.modelo', ({ strapi }) => ({
    async newModelo(ctx) {
        try {
            const { Name, Year_Of_Launch, FK_marca } = ctx.request.body;

            // Validación de campos obligatorios
            if (!FK_marca) {
                return ctx.badRequest('Error: La marca es obligatoria.');
            }
            if (!Name || !Year_Of_Launch) {
                return ctx.badRequest('Error: Todos los campos deben ser completados.');
            }
            const token = ctx.request.headers.authorization?.split(" ")[1];
            // Verificar si el modelo ya existe
            const infoModelo = await axios.get('http://127.0.0.1:1337/api/modelos',{
                headers: {
                    "Authorization": `bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });
            
            const modelos = infoModelo.data.data;
            console.log(modelos);
            const nameModelo = modelos.some(modelo => modelo.Name === Name);
            if (nameModelo) {
                return ctx.badRequest('Error: El nombre del modelo ya existe.');
            }

            const infoMarca = await axios.get('http://127.0.0.1:1337/api/marcas',{
                headers: {
                    "Authorization": `bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });
            
            const marca = infoMarca.data.data;
            console.log(marca);
            const existenciaMarca = marca.some(marca => marca.documentId === FK_marca);
            if (!existenciaMarca) {
                return ctx.badRequest('Error: La marca no existe');
            }

            const data={
                data:{ 
                    Name, 
                    Year_Of_Launch, 
                    FK_marca
                }
            }

            const newModelo = await axios.post('http://127.0.0.1:1337/api/modelos',data,{
                headers: {
                    "Authorization": `bearer ${token}`,
                    "Content-Type": "application/json"
                }
            })

            return ctx.send({ message: 'Modelo creado con éxito', modelo: newModelo});

        } catch (error) {
            ctx.throw(500, `Error interno del servidor: ${error.message}`);
        }
    }
}));

