import { motion } from 'framer-motion';

interface SkillBarProps {
  name: string;
  percentage: number;
  color?: 'primary' | 'secondary';
}

const SkillBar = ({ name, percentage, color = 'primary' }: SkillBarProps) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="font-medium text-sm">{name}</span>
        <span className={`text-xs ${color === 'primary' ? 'text-primary' : 'text-secondary'}`}>
          {percentage}%
        </span>
      </div>
      <div className="skill-progress">
        <motion.div 
          className="skill-progress-bar"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default SkillBar;
