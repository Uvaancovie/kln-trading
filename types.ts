import React from 'react';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Review {
  author: string;
  rating: number;
  text: string;
}

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}