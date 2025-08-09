
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import PlayerDashboard from './pages/PlayerDashboard';
import PaymentPage from './pages/PaymentPage';
import PaymentStatusPage from './pages/PaymentStatusPage';
import IptvLoginPage from './pages/IptvLoginPage';
import RegisterPage from './pages/RegisterPage';
import BrowsePage from './pages/BrowsePage';
import MediaDetailsPage from './pages/MediaDetailsPage';
import PlayerPage from './pages/PlayerPage';


import { AuthProvider } from './context/AuthContext';
import { ChannelProvider } from './context/ChannelContext';
import { ScheduleProvider } from './context/ScheduleContext';
import { SettingsProvider } from './context/SettingsContext';
import { NewsProvider } from './context/NewsContext';
import { PlansProvider } from './context/PlansContext';
import { TransactionsProvider } from './context/TransactionsContext';
import { IptvAuthProvider } from './context/IptvAuthContext';
import { IptvUserProvider } from './context/IptvUserContext';
import { PlaylistProvider } from './context/PlaylistContext';
import { ServerProvider } from './context/ServerContext';
import { MediaProvider } from './context/MediaContext';
import { CustomSectionProvider } from './context/CustomSectionContext';
import { UserListProvider } from './context/UserListContext';

import ProtectedRoute from './components/ProtectedRoute';
import IptvProtectedRoute from './components/IptvProtectedRoute';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <UserListProvider>
          <IptvUserProvider>
            <PlaylistProvider>
              <ServerProvider>
                  <NewsProvider>
                    <PlansProvider>
                      <ChannelProvider>
                        <ScheduleProvider>
                          <TransactionsProvider>
                            <MediaProvider>
                              <IptvAuthProvider>
                                <CustomSectionProvider>
                                  <div className="min-h-screen bg-brand-dark text-white flex flex-col">
                                    <Header />
                                    <main className="flex-grow">
                                      <Routes>
                                        <Route path="/" element={<HomePage />} />
                                        <Route path="/login" element={<LoginPage />} />
                                        <Route path="/register" element={<RegisterPage />} />
                                        <Route path="/pay/:transactionId" element={<PaymentPage />} />
                                        <Route path="/payment-status" element={<PaymentStatusPage />} />
                                        <Route path="/iptv-login" element={<IptvLoginPage />} />
                                        
                                        {/* Admin Routes */}
                                        <Route path="/admin" element={
                                          <ProtectedRoute>
                                            <AdminPage />
                                          </ProtectedRoute>
                                        } />
                                        <Route path="/dashboard" element={
                                          <ProtectedRoute>
                                            <PlayerDashboard />
                                          </ProtectedRoute>
                                        } />

                                        {/* New IPTV Streaming Routes */}
                                        <Route path="/browse" element={
                                          <IptvProtectedRoute>
                                            <BrowsePage />
                                          </IptvProtectedRoute>
                                        }/>
                                        <Route path="/media/:mediaId" element={
                                          <IptvProtectedRoute>
                                            <MediaDetailsPage />
                                          </IptvProtectedRoute>
                                        }/>
                                        <Route path="/play/:mediaId/:seasonIndex?/:episodeIndex?" element={
                                          <IptvProtectedRoute>
                                            <PlayerPage />
                                          </IptvProtectedRoute>
                                        }/>

                                      </Routes>
                                    </main>
                                    <Footer />
                                    <WhatsAppButton />
                                  </div>
                                </CustomSectionProvider>
                              </IptvAuthProvider>
                            </MediaProvider>
                          </TransactionsProvider>
                        </ScheduleProvider>
                      </ChannelProvider>
                    </PlansProvider>
                  </NewsProvider>
              </ServerProvider>
            </PlaylistProvider>
          </IptvUserProvider>
        </UserListProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}

export default App;
