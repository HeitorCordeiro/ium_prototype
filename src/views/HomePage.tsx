"use client";
import React from 'react';
import { useAppContext } from '../context/AppContext';
import Sidebar from '../components/SideBar';
import TrailHubView from './TrailHubView';
import TrailView from './TrailView';
import CommunityHubView from './CommunityHubView';
import CommunityView from './CommunityView';
import PostDetailView from './PostDetailView';
import GroupView from './GroupView';
import EntertainmentView from './EntertainmentView';
import SettingsView from './SettingsView';
import VideoView from './VideoView';
import ModeSwitch from '../features/ModeSwitch';

const viewComponents = {
  home: TrailHubView,
  trail: TrailView,
  communityHub: CommunityHubView,
  community: CommunityView,
  postDetail: PostDetailView,
  group: GroupView,
  entertainment: EntertainmentView,
  settings: SettingsView,
  video: VideoView,
};

export default function HomePage() {
  const { view } = useAppContext();
  const ViewComponent = viewComponents[view];

  return (
    <div className="flex h-screen bg-gray-100 text-gray-800">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex justify-end p-4 bg-white shadow-sm">
          <ModeSwitch />
        </header>
        <div className="flex-1 p-6 overflow-y-auto">
          <ViewComponent />
        </div>
      </main>
    </div>
  );
}
