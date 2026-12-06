// דף הבית: פתיח, כל הסקשנים עם הפרויקטים, קצת עליי וצור קשר
import { useEffect } from 'react';
import Hero from '../components/Hero.jsx';
import CategorySection from '../components/CategorySection.jsx';
import About from '../components/About.jsx';
import Contact from '../components/Contact.jsx';
import { categories } from '../data/categories.js';
import { projects } from '../data/projects.js';
import { owner } from '../data/site.js';
import usePageFocus from '../hooks/usePageFocus.js';

export default function HomePage() {
  usePageFocus();
  useEffect(() => {
    document.title = `${owner.name} | תיק עבודות`;
  }, []);

  return (
    <>
      <Hero />
      {categories.map((category) => (
        <CategorySection
          key={category.id}
          category={category}
          projects={projects.filter((project) => project.category === category.id)}
        />
      ))}
      <About />
      <Contact />
    </>
  );
}
