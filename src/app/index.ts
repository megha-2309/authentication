import express from 'express'
import type {Express} from 'express'

export function createExpressApplication():Express{
    const app = express()


    //middlewares


    //routes
    app.get('/' , (req,res) =>{
        return res.json({message: "Welcome to chaicode Authentication Service"})
    })


    return app
}