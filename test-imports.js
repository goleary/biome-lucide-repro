// Test non-TypeScript imports to see if behavior differs
const { Home, User, Settings } = require('lucide-react');

// ES6 imports
import { Mail, Calendar } from 'lucide-react';
import * as Icons from 'lucide-react';

function TestComponent() {
  return {
    home: Home,
    user: User, 
    settings: Settings,
    mail: Mail,
    calendar: Icons.Calendar
  };
}

module.exports = { TestComponent };