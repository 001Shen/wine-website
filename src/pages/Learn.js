// src/pages/Learn.js
import React from 'react';
import '../styles/Learn.css';

const Learn = () => {
  const wineHistory = [
    { year: '6000 BC', event: 'Earliest evidence of winemaking in Georgia', detail: 'Archaeological findings show the earliest winemaking in the Caucasus region.' },
    { year: '3000 BC', event: 'Egyptians develop sophisticated wine production', detail: 'Egyptian hieroglyphics depict detailed winemaking processes and wine culture.' },
    { year: '800 BC', event: 'Greeks spread viticulture throughout Mediterranean', detail: 'Greek colonization introduced grape cultivation across Southern Europe.' },
    { year: '100 BC', event: 'Romans perfect wine storage in barrels', detail: 'Roman innovations in barrel-making and storage improved wine quality and aging.' },
    { year: '1400 AD', event: 'Monasteries preserve winemaking during Middle Ages', detail: 'Monastic orders maintained winemaking knowledge and techniques.' },
    { year: '1800s', event: 'European wines gain global recognition', detail: 'Classification systems established in Bordeaux and other regions.' },
    { year: 'Today', event: 'New World wines revolutionize the industry', detail: 'Wineries in Americas, Australia, and beyond create innovative styles.' }
  ];

  const wineTypes = [
    {
      name: 'Red Wine',
      description: 'Made from dark-colored grape varieties with skin contact during fermentation.',
      characteristics: ['Full-bodied', 'Tannic structure', 'Berry flavors'],
      examples: ['Cabernet Sauvignon', 'Merlot', 'Pinot Noir'],
      color: '#722F37'
    },
    {
      name: 'White Wine',
      description: 'Typically made from green or yellow grapes with minimal skin contact.',
      characteristics: ['Light-bodied', 'Crisp acidity', 'Citrus notes'],
      examples: ['Chardonnay', 'Sauvignon Blanc', 'Riesling'],
      color: '#F5F1E8'
    },
    {
      name: 'Sparkling Wine',
      description: 'Wine with significant carbon dioxide, creating bubbles.',
      characteristics: ['Effervescent', 'Celebratory', 'Varied sweetness'],
      examples: ['Champagne', 'Prosecco', 'Cava'],
      color: '#C8A97E'
    },
    {
      name: 'Rosé',
      description: 'Pink wine made from red grapes with brief skin contact.',
      characteristics: ['Light-bodied', 'Fruity', 'Versatile'],
      examples: ['Provence Rosé', 'White Zinfandel', 'Spanish Rosado'],
      color: '#E8B4B8'
    },
    {
      name: 'Dessert Wine',
      description: 'Sweet wines typically served with or as dessert.',
      characteristics: ['Sweet', 'Rich', 'Concentrated flavors'],
      examples: ['Sauternes', 'Port', 'Ice Wine'],
      color: '#A44A3F'
    },
    {
      name: 'Fortified Wine',
      description: 'Wines with added spirits, increasing alcohol content.',
      characteristics: ['Higher alcohol', 'Complex', 'Long-lasting'],
      examples: ['Sherry', 'Port', 'Madeira'],
      color: '#5A1A1F'
    }
  ];

  const winemakingSteps = [
    {
      step: 1,
      title: 'Harvesting',
      description: 'Grapes are picked at optimal ripeness, determining the wine\'s potential quality.',
      icon: '🍇'
    },
    {
      step: 2,
      title: 'Crushing & Pressing',
      description: 'Grapes are crushed to release juice, with skins included for red wines.',
      icon: '⚙️'
    },
    {
      step: 3,
      title: 'Fermentation',
      description: 'Yeast converts sugar into alcohol, typically lasting 1-3 weeks.',
      icon: '🍷'
    },
    {
      step: 4,
      title: 'Clarification',
      description: 'Solids are removed through filtering, fining, or settling.',
      icon: '🔍'
    },
    {
      step: 5,
      title: 'Aging & Bottling',
      description: 'Wine is aged in barrels or tanks, then bottled for distribution.',
      icon: '🍾'
    }
  ];

  return (
    <div className="learn-page">
      {/* Hero Section */}
      <section className="learn-hero">
        <div className="hero-content">
          <h1>Wine Education</h1>
          <p>Discover the fascinating world of wine - from ancient history to modern winemaking</p>
        </div>
      </section>

      {/* Content Sections in Order */}
      <div className="learn-content">
        
        {/* 1. What is Wine? Section */}
        <section id="what-is-wine" className="content-section">
          <h2>What is Wine?</h2>
          <div className="what-is-wine-grid">
            <div className="wine-definition">
              <h3>The Essence of Wine</h3>
              <p>
                Wine is an alcoholic beverage made from fermented grapes or other fruits. 
                The natural chemical balance of grapes lets them ferment without the addition of 
                sugars, acids, enzymes, or other nutrients. Wine has been produced for thousands 
                of years and plays an important role in many cultures and ceremonies.
              </p>
              <div className="wine-facts">
                <div className="fact-card">
                  <span className="fact-icon">🍇</span>
                  <h4>Grape Varieties</h4>
                  <p>Over 10,000 varieties used worldwide</p>
                </div>
                <div className="fact-card">
                  <span className="fact-icon">🌍</span>
                  <h4>Global Production</h4>
                  <p>Produced in nearly every country</p>
                </div>
                <div className="fact-card">
                  <span className="fact-icon">⏳</span>
                  <h4>Aging Potential</h4>
                  <p>Some wines improve for decades</p>
                </div>
              </div>
            </div>
            <div className="wine-science">
              <h3>The Science Behind Wine</h3>
              <p>
                Winemaking involves complex chemical processes where yeast interacts with 
                grape sugars to produce alcohol, carbon dioxide, and heat. This fermentation 
                process creates hundreds of compounds that give wine its unique aromas and flavors.
              </p>
              <ul className="science-list">
                <li><strong>Alcohol Content:</strong> Typically 12-15%</li>
                <li><strong>Acidity:</strong> Provides crispness and freshness</li>
                <li><strong>Tannins:</strong> Create structure and aging potential</li>
                <li><strong>Sugars:</strong> Determine sweetness levels</li>
                <li><strong>Aromas:</strong> From fruity to earthy notes</li>
                <li><strong>Body:</strong> Light to full-bodied textures</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 2. Winemaking Process Section */}
        <section id="winemaking" className="content-section">
          <h2>The Winemaking Journey</h2>
          <p className="section-intro">
            Creating wine is both an art and a science. Here's the basic procedure of how wine is made, 
            from vineyard to bottle.
          </p>
          <div className="process-timeline">
            {winemakingSteps.map((step) => (
              <div key={step.step} className="process-step">
                <div className="step-header">
                  <span className="step-icon">{step.icon}</span>
                  <div className="step-number">Step {step.step}</div>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Types of Wines Section */}
        <section id="types" className="content-section">
          <h2>Types of Wine</h2>
          <p className="section-intro">
            Discover the main categories of wine and their unique characteristics.
          </p>
          <div className="wine-types-grid">
            {wineTypes.map((type, index) => (
              <div key={index} className="wine-type-card">
                <div 
                  className="type-color-bar"
                  style={{ backgroundColor: type.color }}
                ></div>
                <h3>{type.name}</h3>
                <p>{type.description}</p>
                <div className="type-details">
                  <div className="characteristics">
                    <h4>Characteristics:</h4>
                    <ul>
                      {type.characteristics.map((char, i) => (
                        <li key={i}>{char}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="examples">
                    <h4>Examples:</h4>
                    <ul>
                      {type.examples.map((example, i) => (
                        <li key={i}>{example}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. History of Wine Section */}
        <section id="history" className="content-section">
          <h2>History of Wine Through the Ages</h2>
          <p className="section-intro">
            Wine has been part of human civilization for millennia. Explore its rich history through the ages.
          </p>
          <div className="history-timeline">
            {wineHistory.map((item, index) => (
              <div key={index} className="history-item">
                <div className="history-marker">
                  <div className="marker-dot"></div>
                  <div className="marker-line"></div>
                </div>
                <div className="history-content">
                  <h3>{item.year}</h3>
                  <h4>{item.event}</h4>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Learn;