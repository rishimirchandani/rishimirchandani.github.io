import React, { useEffect } from 'react';
import Wide from '../components/Wide';

const testimonials = [
    {
        group: 'Parents',
        quotes: [
            {
                name: 'Vera P.',
                text: `When I say that I feel extremely honored to recommend Rishi as a piano teacher, I mean every word. Anyone, regardless of age or level of experience, would be incredibly fortunate to have him as a teacher and mentor.

My daughter and I first met Rishi when he filled in for her regular piano teacher one day. After that lesson, we immediately switched to him and continued studying with him for several years until he was relocated to London. Without a doubt, Rishi is the finest piano teacher we have ever had the privilege of knowing. We feel incredibly grateful for having crossed paths with him—not only as an extraordinary musician but also as an exceptional human being.

Rishi’s mastery of musical expression through the piano is nothing short of impeccable and magical. Anyone who has attended his concerts would understand just how captivating, moving, and soul-stirring his interpretations can be. Equally remarkable is his patience, dedication, and genuine commitment to nurturing young musicians. Through his thoughtful guidance, he gave my daughter a strong technical foundation, deepened her understanding and appreciation of music, and, most importantly, helped her develop a genuine and lasting love for it.

But beyond his remarkable musical talent and teaching abilities, what makes Rishi truly special is his heart of gold. The authenticity, kindness, and thoughtfulness with which he approaches music, relationships, and life itself have left a lasting impression on my daughter. His influence extends far beyond the piano, shaping not only her musical journey but also the way she sees and appreciates the world around her.

We are profoundly appreciative of having had someone like Rishi as a teacher and role model. I recommend him wholeheartedly to anyone seeking not only an accomplished and professional piano instructor but also a dedicated mentor who genuinely cares about his students and brings his very best to every lesson. Anyone fortunate enough to learn from him will gain so much more than musical skills.`
            },
            {
                name: 'Yong C.',
                text: `Rishi taught piano to my two kids here in NYC for years. To this day, we still wish he would come back to NY to teach.

Not only is Rishi an exceptional piano teacher, he is an inspiration and really gets to know the students, and families, on a personal level. His teaching style naturally, somehow, connected all his private students so they could learn from each other. It felt so close and intimate; we just really miss all that.

With much love from NYC.`
            }
        ]
    },
    {
        group: 'Students',
        quotes: [
            {
                name: 'Laia V.',
                text: `I had the pleasure of learning from Rishi for several years. He completely changed the course of my music education. Beyond being a fantastic musician, he adapted to my needs as a student in order to let me grow. He also knew exactly when to challenge me. His passion as a teacher is amazing to experience, and I would recommend him every single time.`
            },
            {
                name: 'Stephen B.',
                text: `Rishi is an incredible pianist with an insightful musical approach. Coupled with real critical thinking and a superb technical faculty, he possess a truly thoughtful sensitivity to the needs of the student, which makes him a great teacher - from ironing out those tricky technical passages within pieces to helping you discover and grasp big picture musical phrases you didn’t even know were there. I would highly recommend Rishi as a piano tutor.`
            }
        ]
    },
    {
        group: 'Colleagues',
        quotes: [
            {
                name: 'Kelsey Ma',
                text: `I've had the pleasure of knowing and teaching alongside Rishi, and I can confidently say that he is a talented, thoughtful, and deeply caring teacher. He has a remarkable ability to share the joy of music in a way that both inspires and motivates, and I've seen firsthand how his students grow not only as musicians, but as individuals. There are many piano teachers out there—but Rishi is truly a special one.`
            },
            {
                name: 'Sophiko Simsive',
                text: `Having known Rishi Mirchandani since 2017, I can attest that he is an experienced, knowledgeable, and effective teacher. He has wide experience as a performer and is well-liked among his peers in the musical community. He cares deeply about his students and gives them the kindest support and guidance. Lucky whoever gets to study with him!`
            }
        ]
    }
];

function Teaching() {
    return (
        <div className="Section Teaching">
            <div className="teaching-intro">
                <p>
                    Rishi Mirchandani is on the piano faculty at <a href="https://www.charterhouse.org.uk/" target="_blank" rel="noopener noreferrer">Charterhouse</a> and offers one-to-one private lessons in the Hammersmith and Barnes area in London. He has experience teaching students from beginner to pre-professional levels, with ages ranging from 5 to 70+. His private students have a 100% success rate of achieving Merit or Distinction on ABRSM exams. His students have also been invited to play at Carnegie Hall, New York, and the Centre for Fine Arts, Brussels following competition successes.
                </p>
                <p>
                    Rishi has taught masterclasses as a guest artist at the Carnegie Mellon Preparatory School of Music. He also previously served as a Teaching Artist at <a href="https://www.midoriandfriends.org/" target="_blank" rel="noopener noreferrer">Midori &amp; Friends</a> and as a Teaching Fellow at the <a href="https://www.newschool.edu/mannes/" target="_blank" rel="noopener noreferrer">Mannes School of Music</a>.
                </p>
                <p>
                    Rishi is currently accepting new private students. Interested students or parents may schedule an interview at no charge by emailing <a href="mailto:hello@rishimirchandani.com">hello@rishimirchandani.com</a>.
                </p>
            </div>

            <div className="teaching-philosophy">
                <h2>Teaching Philosophy</h2>
                <div className="philosophy-grid">
                    <article className="philosophy-card">
                        <h3>Experiential Learning</h3>
                        <p>Rishi’s approach as a teacher is deeply informed by David A. Kolb’s Experiential Learning Theory. He believes it is critical for students to be actively engaged in the learning process as opposed to passively receiving new information. Wherever possible, he avoids “spoonfeeding” directions to students in lessons. Instead, he asks questions, plays games, initiates guided improvisation, and creates other activities to enable his students to experience, explore, and discover.</p>
                    </article>
                    <article className="philosophy-card">
                        <h3>Positive Learning Environment</h3>
                        <p>Rishi has high expectations for his students, but firmly believes that the greatest source of motivation for practicing exists within the students themselves. Excessive pressure from a parent or teacher, or the promise of extrinsic prizes for good work, will not lead to long-lasting motivation or a genuinely satisfying learning process. He tries to activate each student’s intrinsic motivation with listening assignments and a joyful, non-threatening atmosphere within the lesson.</p>
                    </article>
                    <article className="philosophy-card">
                        <h3>Technical Approach</h3>
                        <p>Rishi helps his students understand the correlation between physical gestures and expression, since every technical habit is heard by the listener as a musical decision. For students who need foundational work on technique, he shares the ideas of Claudio Arrau and Menahem Pressler (who are both a part of his pedagogical lineage) about ergonomic and musically thoughtful use of the fingers, wrists, and arms.</p>
                    </article>
                    <article className="philosophy-card">
                        <h3>Integration of Technology</h3>
                        <p>Rishi uses age-appropriate apps and websites such as <a href="https://apps.apple.com/gb/app/staffwars-grandstaff/id6749398944" target="_blank" rel="noopener noreferrer">Staff Wars</a>, <a href="https://www.musictheory.net/products/tenuto" target="_blank" rel="noopener noreferrer">Tenuto</a>, and <a href="https://sproutbeat.com/" target="_blank" rel="noopener noreferrer">SproutBeat</a> to gamify learning, solidify theory skills, and create opportunities for students to engage with music even when they are not at the piano.</p>
                    </article>
                    <article className="philosophy-card">
                        <h3>Community</h3>
                        <p>Research shows that learning as a social endeavour is highly effective. Therefore, Rishi believes that friendship and camaraderie among his students are essential to their progress. When possible, he tries to pair students in duets and conducts group classes two or three times each term. Rishi organises recitals at the end of each term and encourages every student to participate.</p>
                    </article>
                    <article className="philosophy-card">
                        <h3>Bespoke Curriculum</h3>
                        <p>Recognising that there is no one-size-fits-all approach to learning the piano, Rishi devises an individually tailored curriculum for each student based on their particular needs and goals. He draws on a vast knowledge of various methodologies and repertoire to determine the best fit for each student.</p>
                    </article>
                </div>
            </div>

            <div className="teaching-testimonials">
                <h2>Testimonials</h2>
                {testimonials.map((section) => (
                    <section className="testimonial-group" key={section.group}>
                        <h3>{section.group}</h3>
                        <div className="testimonial-list">
                            {section.quotes.map((quote) => (
                                <blockquote className="testimonial" key={quote.name}>
                                    {quote.text.split(/\n\s*\n/).map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}
                                    <footer>- {quote.name}</footer>
                                </blockquote>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}

function TeachingPage() {
    useEffect(() => {
        const pageTitle = 'Piano Teacher in Hammersmith & Barnes, London | Rishi Mirchandani';
        const description = 'Private piano lessons in Hammersmith and Barnes, London, with international concert pianist Rishi Mirchandani. Individual tuition for children and adults, from beginners to advanced students.';

        document.title = pageTitle;

        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.setAttribute('name', 'description');
            document.head.appendChild(metaDescription);
        }
        metaDescription.setAttribute('content', description);

        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', 'https://rishimirchandani.com/teaching');

        const structuredData = {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Rishi Mirchandani',
            jobTitle: 'Concert Pianist and Piano Teacher',
            url: 'https://rishimirchandani.com/',
            description,
            knowsAbout: ['Piano teaching', 'Classical piano', 'Piano performance'],
            makesOffer: {
                '@type': 'Offer',
                itemOffered: {
                    '@type': 'Service',
                    name: 'Private piano lessons',
                    serviceType: 'Piano tuition',
                    areaServed: [
                        { '@type': 'Place', name: 'Hammersmith, London' },
                        { '@type': 'Place', name: 'Barnes, London' },
                    ],
                },
            },
        };
        let schemaScript = document.getElementById('teaching-page-structured-data');
        if (!schemaScript) {
            schemaScript = document.createElement('script');
            schemaScript.id = 'teaching-page-structured-data';
            schemaScript.type = 'application/ld+json';
            document.head.appendChild(schemaScript);
        }
        schemaScript.textContent = JSON.stringify(structuredData);
    }, []);

    return (
        <div className="TeachingPage">
            <Wide src="/Laia%20lesson%20photo.png" title="Teaching" offset={30} />
            <Teaching />
        </div>
    );
}

export default TeachingPage;
