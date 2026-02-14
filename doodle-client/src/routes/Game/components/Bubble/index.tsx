import React, { HTMLAttributes } from 'react';

const Bubble = (props: Omit<HTMLAttributes<HTMLDivElement>, 'className'>) => {
  return (
    <div
      className="flex gap-2 items-center justify-center border-2 rounded-sm border-light-chalk-white p-3 w-full text-ink"
      {...props}
    />
  );
};

export default Bubble;
