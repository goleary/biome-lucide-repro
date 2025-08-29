import React from 'react';

// Test various lucide-react import patterns
import { Home } from 'lucide-react';
import { User, Settings, Mail } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

// Test default import (if supported)
import Lucide from 'lucide-react';

// Test dynamic/conditional imports
const iconName = 'Star';
import { Star } from 'lucide-react';

export function TestComponent() {
  return (
    <div>
      <Home size={24} />
      <User size={24} />
      <Settings size={24} />
      <Mail size={24} />
      <LucideIcons.Calendar size={24} />
      <Star size={24} />
    </div>
  );
}