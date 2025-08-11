import React from 'react'

import { Routes, Route, BrowserRouter, NavLink } from 'react-router-dom';
import { Inicio } from '../components/Inicio';
import { Portafolio } from '../components/Portafolio';
import { Servicio } from '../components/Servicio';
import { Curriculum } from '../components/Curriculum';
import { Contacto } from '../components/Contacto';
import { HeaderNav } from '../layout/HeaderNav';
import { Footer } from '../layout/Footer';

export const Rutas = () => {

    return (
        <BrowserRouter>

            <HeaderNav></HeaderNav>

            <section className='content'>
                <Routes>
                    <Route path='/' element={<Inicio />} />
                    <Route path='/inicio' element={<Inicio />} />
                    <Route path='/portafolio' element={<Portafolio />} />
                    <Route path='/servicio' element={<Servicio />} />
                    <Route path='/curriculum' element={<Curriculum />} />
                    <Route path='/contacto' element={<Contacto />} />
                </Routes>
            </section>

            <Footer></Footer>


        </BrowserRouter>
    )
}