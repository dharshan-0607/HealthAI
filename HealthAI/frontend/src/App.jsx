import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n/i18n';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AIChecker from './pages/AIChecker';
import Symptoms from './pages/Symptoms';
import Analysis from './pages/Analysis';
import Reports from './pages/Reports';
import Contact from './pages/Contact';
import About from './pages/About';

function App() {
    return (
        <I18nextProvider i18n={i18n}>
            <BrowserRouter>
                <AuthProvider>
                    <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="ai-checker" element={<AIChecker />} />
                        <Route path="symptoms" element={
                            <ProtectedRoute>
                                <Symptoms />
                            </ProtectedRoute>
                        } />
                        <Route path="analysis" element={
                            <ProtectedRoute>
                                <Analysis />
                            </ProtectedRoute>
                        } />
                        <Route path="reports" element={<Reports />} />
                        <Route path="contact" element={<Contact />} />
                        <Route path="about" element={<About />} />
                    </Route>
                </Routes>
                </AuthProvider>
            </BrowserRouter>
        </I18nextProvider>
    );
}

export default App;
