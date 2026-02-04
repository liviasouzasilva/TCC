import { useState } from 'react';
import { LoginScreen } from '@/app/components/LoginScreen';
import { TravelPreferencesForm } from '@/app/components/TravelPreferencesForm';
import { MainDashboard } from '@/app/components/MainDashboard';
import { CategoryView } from '@/app/components/CategoryView';
import { generateTravelPlan, TravelPlan } from '@/app/utils/travelPlanner';

interface TravelPreferences {
  travelStyle: string;
  personality: string;
  budget: string;
  travelers: string;
  duration: string;
  destination: string;
  travelDate: string;
  hasDestination: boolean;
  interests: string[];
}

interface UserData {
  name: string;
  gender: string;
}

type Screen = 'login' | 'preferences' | 'dashboard' | 'category';
type Category = 'places' | 'restaurants' | 'accommodations' | null;

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [preferences, setPreferences] = useState<TravelPreferences | null>(null);
  const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category>(null);

  const handleLogin = (name: string, gender: string) => {
    setUserData({ name, gender });
    setCurrentScreen('preferences');
  };

  const handlePreferencesSubmit = (prefs: TravelPreferences) => {
    setPreferences(prefs);
    const plan = generateTravelPlan(prefs);
    setTravelPlan(plan);
    setCurrentScreen('dashboard');
  };

  const handleSelectCategory = (category: 'places' | 'restaurants' | 'accommodations') => {
    setSelectedCategory(category);
    setCurrentScreen('category');
  };

  const handleBackToDashboard = () => {
    setSelectedCategory(null);
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setUserData(null);
    setPreferences(null);
    setTravelPlan(null);
    setSelectedCategory(null);
    setCurrentScreen('login');
  };

  // Login Screen
  if (currentScreen === 'login') {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Preferences Form
  if (currentScreen === 'preferences' && userData) {
    return (
      <TravelPreferencesForm
        userName={userData.name}
        userGender={userData.gender}
        onSubmit={handlePreferencesSubmit}
      />
    );
  }

  // Main Dashboard
  if (currentScreen === 'dashboard' && userData && preferences && travelPlan) {
    return (
      <MainDashboard
        userName={userData.name}
        userGender={userData.gender}
        preferences={preferences}
        onSelectCategory={handleSelectCategory}
        onLogout={handleLogout}
      />
    );
  }

  // Category View
  if (currentScreen === 'category' && selectedCategory && travelPlan) {
    return (
      <CategoryView
        category={selectedCategory}
        plan={travelPlan}
        onBack={handleBackToDashboard}
      />
    );
  }

  // Fallback
  return <LoginScreen onLogin={handleLogin} />;
}
