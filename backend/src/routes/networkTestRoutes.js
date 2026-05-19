import { Router } from 'express';


const networkTestRoutes = Router();

networkTestRoutes.get('/www', async (req, res) => {
    const result = await fetch('https://jsonplaceholder.typicode.com/todos')
    const data = await result.json();
    res.json({
        message : "It is working",
        data
    })
})


export default networkTestRoutes;