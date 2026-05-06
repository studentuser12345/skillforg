'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  delay?: number;
}

export const StatsCard = ({ title, value, icon: Icon, color, delay = 0 }: StatsCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white border border-card-border rounded-xl p-5 flex items-center justify-between"
    >
      <div>
        <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1">
          {title}
        </p>
        <h3 className="text-2xl font-bold text-text-primary tracking-tight">
          {value}
        </h3>
      </div>
      <div className={`p-3 rounded-xl bg-${color} flex items-center justify-center text-white shadow-lg shadow-${color}/20`}>
        <Icon size={24} />
      </div>
    </motion.div>
  );
};
