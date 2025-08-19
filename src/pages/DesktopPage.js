import React, { useEffect, useRef, useState } from 'react';
import { DndContext } from '@dnd-kit/core';
import { Button, Container, Navbar, NavLogo, Text, NavItem } from 'retro-react';
import { styled } from 'retro-react';
import { Descon } from './Descon';
import crab from '../assets/crab-inator.png'
import crust from '../assets/crust-inator.gif'

export const Desktop = () => {


    return (
        <div>
            <Descon />
            <nav className="navbar">
                <div className="navbar-left">
                    <img src={crab} className="navbar-icon" alt="logo" />
                    <Button className='navbar-button'>
                        <img src={crust} className="navbar-icon" alt="logo" />
                        {/* <a href="/products">Products</a> */}
                        Passing GULL
                    </Button>
                    <Button className='navbar-button'>
                        {/* <a href="/about">About Us</a> */}
                        Jerimander 
                    </Button>
                    <Button className='navbar-button'>
                        {/* <a href="/contact">Contact</a> */}
                        Contact
                    </Button>
                </div>

                <div className="navbar-right">
                    <Button className='navbar-button'>
                        Products
                        {/* <a href="/products">Products</a> */}
                    </Button>

                    <a href="/account" className="user-icon">
                        <img src={crust} className="navbar-icon" alt="logo" />
                        <i className="fas fa-user"></i>
                    </a>
                </div>
            </nav>
        </div>
    );
};