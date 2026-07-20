import { promises as fs } from 'fs';
import path from 'path';

export type Testimonial = {
  name: string;
  role?: string;
  property?: string;
  quote: string;
};

const testimonialsDir = path.join(process.cwd(), 'content', 'testimonials');

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const files = await fs.readdir(testimonialsDir);
    const jsonFiles = files.filter((file) => file.endsWith('.json'));
    const testimonials = await Promise.all(
      jsonFiles.map(async (file) => {
        const raw = await fs.readFile(path.join(testimonialsDir, file), 'utf8');
        return JSON.parse(raw) as Testimonial;
      }),
    );

    return testimonials.filter((item) => item.name && item.quote);
  } catch {
    return [];
  }
}
