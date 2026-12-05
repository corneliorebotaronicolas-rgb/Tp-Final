import React from 'react'
import { Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen'
import {LoginScreen} from './Screens/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen'
import NotFoundScreen from './Screens/NotFoundScreen'
import ContactDetailScreen from './Screens/ContactDetailScreen'
import ContactProfileScreen from './Screens/ContactProfileScreen'
import NewContactScreen from './Screens/NewContactScreen'
import NewGroupScreen from './Screens/NewGroupScreen'
import CallsScreen from './Screens/CallsScreen'
import SettingsScreen from './Screens/SettingsScreen'
import { ContactDetailContextProvider } from './Context/ContactDetailContext'
import ChatLayout from './Components/ChatLayout/ChatLayout'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'

export default function App() {
  return (
    <Routes>

      <Route element={<ProtectedRoute/>}>
        <Route element={<ChatLayout/>}>
          <Route path='/' element={<HomeScreen/>} />
          <Route path='/home' element={<HomeScreen/>} />
          <Route path='/nuevo' element={<NewContactScreen/>} />
          <Route path='/grupo/nuevo' element={<NewGroupScreen/>} />
          <Route path='/llamadas' element={<CallsScreen/>} />
          <Route path='/ajustes' element={<SettingsScreen/>} />

          <Route element={<ContactDetailContextProvider/>}>
            <Route path='/contact/:contact_id' element={<ContactDetailScreen/>} />
            <Route path='/contact/:contact_id/profile' element={<ContactProfileScreen/>} />
          </Route>
        </Route>
      </Route>

      <Route path='/login' element={<LoginScreen/>} />
      <Route path='/register' element={<RegisterScreen/>} />
      <Route path='/*' element={<NotFoundScreen/>} />

    </Routes>
  )
}