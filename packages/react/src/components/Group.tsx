import React from 'react';
import type { Options } from 'roughjs';

export interface GroupProps {
  options?: Options;
  children?: React.ReactNode;
}

export const Group: React.FC<GroupProps> = ({ children }) => {
  // Group will be handled by Canvas component
  return React.createElement(React.Fragment, null, children);
};
