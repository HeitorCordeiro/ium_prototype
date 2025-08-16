"use client";

import React, { ReactElement } from 'react';
import { useAppContext } from '../context/AppContext';
import { View } from '../types';

// Ícones SVG para a sidebar
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const TrailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const CommunityIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;


const SidebarItem = ({ 
  icon, label, viewName, activeView, setView 
}: { 
  icon: ReactElement; 
  label: string; 
  viewName: View; 
  activeView: View; 
  setView: (v: View) => void 
}) => {
  const isActive = activeView === viewName;
  const baseClasses = "flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all duration-200";
  const activeClasses = "bg-blue-500 text-white shadow-lg";
  const inactiveClasses = "hover:bg-gray-200";

  return (
    <li onClick={() => setView(viewName)} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
      {icon}
      <span className="font-semibold">{label}</span>
    </li>
  );
};



const Sidebar = () => {
  const { mode, view, setView } = useAppContext();
  const isFocusMode = mode === 'foco';

  return (
    <aside className="w-64 bg-white shadow-md flex flex-col p-4 transition-all duration-300">
      <div className="text-2xl font-bold text-blue-600 mb-8 border-b pb-4">
        YouFocus
      </div>
      <nav>
        <ul className="space-y-2">
          <SidebarItem icon={<HomeIcon />} label="Início" viewName="home" activeView={view} setView={setView} />
          {isFocusMode && (
            <>
              <SidebarItem icon={<TrailIcon />} label="Trilha" viewName="trail" activeView={view} setView={setView} />
              <SidebarItem icon={<CommunityIcon />} label="Comunidades" viewName="communityHub" activeView={view} setView={setView} />
            </>
          )}
          {!isFocusMode && (
            <SidebarItem icon={<CommunityIcon />} label="Entretenimento" viewName="entertainment" activeView={view} setView={setView} />
          )}
        </ul>
      </nav>
      <div className="mt-auto">
         <SidebarItem icon={<SettingsIcon />} label="Configurações" viewName="settings" activeView={view} setView={setView} />
      </div>
    </aside>
  );
};

export default Sidebar;
