'use client';

import React, { useState, useEffect } from 'react';

// Helper function to decode HTML entities
const decodeHTMLEntities = (text) => {
  const textArea = document.createElement('textarea');
  textArea.innerHTML = text;
  return textArea.value;
};

const TableOfContents = ({ content }) => {
  const [headings, setHeadings] = useState([]);

  useEffect(() => {
    if (!content) {
      setHeadings([]);
      return;
    }

    try {
      // Extract headings from HTML content
      const matches = [];
      
      // Use regex to find h2 and h3 tags with IDs
      const h2Regex = /<h2[^>]*id="([^"]*)"[^>]*>([^<]+)<\/h2>/g;
      const h3Regex = /<h3[^>]*id="([^"]*)"[^>]*>([^<]+)<\/h3>/g;
      
      let match;
      
      // Find all h2 headings
      while ((match = h2Regex.exec(content)) !== null) {
        matches.push({
          level: 2,
          text: decodeHTMLEntities(match[2].trim()),
          id: match[1]
        });
      }
      
      // Find all h3 headings
      while ((match = h3Regex.exec(content)) !== null) {
        matches.push({
          level: 3,
          text: decodeHTMLEntities(match[2].trim()),
          id: match[1]
        });
      }
      
      // Sort by position in content
      matches.sort((a, b) => {
        const aPos = content.indexOf(`id="${a.id}"`);
        const bPos = content.indexOf(`id="${b.id}"`);
        return aPos - bPos;
      });
      
      setHeadings(matches);
    } catch (error) {
      console.error('Error parsing table of contents:', error);
      setHeadings([]);
    }
  }, [content]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav aria-label="On this page" className="hidden border-t-2 border-ink pt-4 lg:block">
      <h2 className="mb-2 text-lg font-bold">On this page</h2>
      <ul className="text-[0.9375rem] leading-snug">
        {headings.filter((heading) => heading.level === 2).map((heading) => (
          <li key={heading.id}>
            <a href={`#${heading.id}`} className="block py-1.5 text-gray-700 hover:text-primary-700">{heading.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TableOfContents;
