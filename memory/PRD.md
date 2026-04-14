# Business Restart Event - Landing Page PRD

## Problem Statement
Създаване на модерна, responsive landing page за събитието Business Restart на Haivazian Academy. Страницата трябва да бъде визуално впечатляваща с анимации, паралакс ефекти и да конвертира посетители в регистрации.

## Tech Stack
- Frontend: React 19 with CSS (not SCSS due to template limitations)
- Styling: Custom CSS with animations
- UI Components: Shadcn UI components (Accordion)
- Icons: Lucide React
- Video: Wistia embed, YouTube Shorts carousel
- Deployment: Frontend only (no backend needed)

## User Personas
- Бизнес собственици с 5-10 години опит
- Хора, които искат да систематизират бизнеса си
- Предприемачи, които търсят решения за оперативна автономност

## Color Scheme
- Primary Blue: #003c94
- Primary Orange: #d97c2f  
- Secondary Yellow: #f8bd63
- Primary buttons: #d97c2f background with #003c94 text
- Secondary buttons: #f8bd63 background with #003c94 text

## Implemented Features (14 Dec 2024)

### Header
- ✅ Sticky header с лого и CTA бутон
- ✅ Smooth scroll към билетната секция
- ✅ Промяна на стил при скролване
- ✅ Responsive за mobile

### Hero Section
- ✅ Паралакс ефект на фона
- ✅ Градиентен overlay
- ✅ Pattern overlay за текстура
- ✅ Анимации при влизане (fade-in-up)
- ✅ Pain points секция с hover ефекти

### Video Section
- ✅ Wistia video embed
- ✅ Детайли за събитието (дата и място)
- ✅ CTA бутон към билети

### Content Sections
- ✅ "Какво е това събитие" - стилизирана типография
- ✅ "За кого е" - checkpoints с hover анимации
- ✅ "За кого НЕ е" - X иконки с различен стил
- ✅ Системна секция с numbered steps (01, 02, 03)

### About Philip Section
- ✅ Централизирана card с информация
- ✅ Achievement list с hover ефекти
- ✅ Mission statement

### Tickets Section (CRITICAL - ID: #tickets)
- ✅ 3 билетни опции:
  - Онлайн Достъп (27€)
  - Стандартен Билет (80€) - featured
  - ВИП Пакет (147€) - с VIP badge
- ✅ Зачеркнати стари цени
- ✅ Feature lists с check marks
- ✅ Hover ефекти и scale transforms
- ✅ Placeholder бутони (готови за външни линкове)
- ✅ Повторена Philip информация след билетите

### Testimonials Section
- ✅ YouTube video carousel
- ✅ 5 видео клипа от satisfied clients
- ✅ Navigation buttons (prev/next)
- ✅ Dots indicator за позиция
- ✅ Smooth slide transitions

### FAQ Section
- ✅ Shadcn Accordion component
- ✅ 6 често задавани въпроса
- ✅ Smooth expand/collapse анимации
- ✅ Hover ефекти

### Final CTA Section
- ✅ Градиентен фон
- ✅ Мощно призоваване за действие
- ✅ CTA бутон към билети
- ✅ Гаранция за удовлетворение

### Footer
- ✅ Лого и брандинг
- ✅ Социални медии линкове (Facebook, Instagram)
- ✅ Copyright информация
- ✅ Тъмен gradient дизайн

## Animations & Effects
- ✅ Fade-in-up animations за секции
- ✅ Паралакс scrolling в hero
- ✅ Hover transforms и shadows
- ✅ Smooth scrolling navigation
- ✅ Gradient overlays
- ✅ Custom scrollbar с brand colors

## Responsive Design
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (375px - 767px)
- ✅ Touch-friendly buttons
- ✅ Адаптивна типография

## External Links (Placeholders)
Currently all registration buttons are placeholders. Client will update with actual payment/registration links:
- Online ticket button
- Standard ticket button  
- VIP ticket button

## YouTube Videos
- https://youtube.com/shorts/Xb7Ewm17p_c
- https://youtube.com/shorts/yvALfrMRexo
- https://www.youtube.com/shorts/vuQ68y2cxd4
- https://www.youtube.com/shorts/s2CpjcySYzI
- https://www.youtube.com/shorts/-cUiFFdQvd8

## What's NOT Implemented
- Backend functionality (not needed)
- Form submissions (external payment providers)
- Analytics tracking
- Cookie consent
- Multi-language support

## Next Steps
1. Client to provide actual payment/registration URLs
2. Optional: Add Google Analytics
3. Optional: SEO optimization
4. Optional: Performance optimization for images
5. Optional: Add more micro-interactions

## Performance Notes
- All images loaded from CDN
- CSS animations hardware-accelerated
- Lazy loading for video embeds
- Optimized for 60fps scrolling

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)
