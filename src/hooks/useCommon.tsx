import { useContext } from 'react';
import { CommonContext } from '@/contexts/common/commonContext';

export function useCommon() {
  const context = useContext(CommonContext);
  if (!context) {
    throw new Error('useCommon must be used within an CommonProvider');
  }
  return context;
}
