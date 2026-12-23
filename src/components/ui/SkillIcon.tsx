import {
  Brain,
  Laptop,
  Lightbulb,
  MessageCircle,
  Mic,
  Sparkles,
} from 'lucide-react';
import type { SkillIconName } from '../../types';

export interface SkillIconProps {
  name: SkillIconName;
  size?: number;
  className?: string;
}

export function SkillIcon({ name, size = 24, className }: SkillIconProps) {
  switch (name) {
    case 'sparkles':
      return <Sparkles size={size} className={className} aria-hidden="true" />;
    case 'message-circle':
      return <MessageCircle size={size} className={className} aria-hidden="true" />;
    case 'mic':
      return <Mic size={size} className={className} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb size={size} className={className} aria-hidden="true" />;
    case 'laptop':
      return <Laptop size={size} className={className} aria-hidden="true" />;
    case 'brain':
      return <Brain size={size} className={className} aria-hidden="true" />;
  }
}
