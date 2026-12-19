import React, { useEffect, useRef } from 'react';

// Logo SVG components
const FullLogoSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 90">
    <path fill="currentColor" d="M37.5 2 L73 19 L37.5 36 L2 19 Z"/><path fill="currentColor" d="M2 39 L37.5 56 L73 39 L73 47 L37.5 64 L2 47 Z"/><path fill="currentColor" d="M2 63 L37.5 80 L73 63 L73 71 L37.5 88 L2 71 Z"/><text x="92" y="64" fontSize="54" fontFamily="system-ui, -apple-system, Segoe UI, sans-serif" fontWeight="600" fill="currentColor">envy ui</text>
  </svg>
);

const IconOnlySVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 75 90">
    <path fill="currentColor" d="M37.5 2 L73 19 L37.5 36 L2 19 Z"/><path fill="currentColor" d="M2 39 L37.5 56 L73 39 L73 47 L37.5 64 L2 47 Z"/><path fill="currentColor" d="M2 63 L37.5 80 L73 63 L73 71 L37.5 88 L2 71 Z"/>
  </svg>
);

export interface SideNavProps {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
  expandedItems?: Set<string>;
  setExpandedItems?: (value: Set<string>) => void;
}

export const SideNav: React.FC<SideNavProps> = ({ 
  collapsed, 
  setCollapsed, 
  expandedItems = new Set(),
  setExpandedItems = () => {}
}) => {
  const toggleExpand = (key: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(key)) {
      newExpanded.delete(key);
    } else {
      newExpanded.add(key);
    }
    setExpandedItems(newExpanded);
  };
  
  const contentRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const updateScrollShadows = () => {
      const { scrollTop, scrollHeight, clientHeight } = content;
      const hasScroll = scrollHeight > clientHeight;
      const isAtTop = scrollTop <= 1; // Allow 1px tolerance
      const isAtBottom = Math.abs(scrollHeight - clientHeight - scrollTop) <= 1;
      const nav = content.closest('.eui-side-nav') as HTMLElement;
      
      if (hasScroll) {
        content.classList.toggle('has-scroll-top', !isAtTop);
        content.classList.toggle('has-scroll-bottom', !isAtBottom);
        if (nav) {
          nav.classList.toggle('has-scroll-top', !isAtTop);
          nav.classList.toggle('has-scroll-bottom', !isAtBottom);
        }
      } else {
        content.classList.remove('has-scroll-top', 'has-scroll-bottom');
        if (nav) {
          nav.classList.remove('has-scroll-top', 'has-scroll-bottom');
        }
      }
    };

    // Initial check with small delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      updateScrollShadows();
    }, 100);

    // Update on scroll
    content.addEventListener('scroll', updateScrollShadows, { passive: true });
    
    // Update on resize (content might change)
    const resizeObserver = new ResizeObserver(() => {
      // Use requestAnimationFrame to ensure layout is complete
      requestAnimationFrame(updateScrollShadows);
    });
    resizeObserver.observe(content);

    return () => {
      clearTimeout(timeoutId);
      content.removeEventListener('scroll', updateScrollShadows);
      resizeObserver.disconnect();
    };
  }, [collapsed, expandedItems]); // Re-run when layout changes
  
  return (
    <nav 
      className={`eui-side-nav ${collapsed ? 'eui-side-nav--collapsed' : ''}`}
      role="navigation"
      aria-label="Application navigation"
    >
      {/* Header */}
      <div className="eui-side-nav__header">
        <a 
          href="/" 
          className="eui-logo" 
          data-eui-variant={collapsed ? "icon-only" : "full"}
          data-eui-size="md"
          data-eui-color="inverse"
          aria-label="Home"
        >
          <span className="eui-logo__svg eui-logo__svg--full">
            <FullLogoSVG />
          </span>
          <span className="eui-logo__svg eui-logo__svg--icon">
            <IconOnlySVG />
          </span>
        </a>
        <div className="eui-side-nav__tooltip">Envy UI</div>
      </div>
      
      {/* Toggle button */}
      <button 
        className="eui-side-nav__toggle"
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
      >
        <span 
          className="eui-side-nav__toggle-icon"
          data-eui-icon={collapsed ? "chevron-right" : "chevron-left"}
          aria-hidden="true"
        />
      </button>
      
      {/* Content */}
      <div className="eui-side-nav__content" ref={contentRef}>
        <ul className="eui-side-nav__list">
          {/* Section: Plans */}
          <li className="eui-side-nav__section">
            <div className="eui-side-nav__section-title">Plans</div>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="plan" aria-hidden="true" />
                <span className="eui-side-nav__item-label">View/Edit Plan</span>
              </div>
              <div className="eui-side-nav__tooltip">View/Edit Plan</div>
            </button>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="submit-updates" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Submit Updates</span>
                <span className="eui-side-nav__item-badge">3</span>
              </div>
              <div className="eui-side-nav__tooltip">Submit Updates (3)</div>
            </button>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button" data-eui-active="true">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="plan-reports" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Reports</span>
              </div>
              <div className="eui-side-nav__tooltip">Reports</div>
            </button>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="plan-dashboards" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Public Dashboards</span>
              </div>
              <div className="eui-side-nav__tooltip">Public Dashboards</div>
            </button>
          </li>
          
          {/* Separator */}
          <li>
            <div className="eui-side-nav__separator" role="separator" />
          </li>
          
          {/* Section: Projects */}
          <li className="eui-side-nav__section">
            <div className="eui-side-nav__section-title">Projects</div>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="tasks" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Tasks</span>
              </div>
              <div className="eui-side-nav__tooltip">Tasks</div>
            </button>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="pencil-ruler" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Projects Planning</span>
              </div>
              <div className="eui-side-nav__tooltip">Projects Planning</div>
            </button>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="map-marked-alt" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Projects Dashboard</span>
              </div>
              <div className="eui-side-nav__tooltip">Projects Dashboard</div>
            </button>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="plan-reports" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Project Reports</span>
              </div>
              <div className="eui-side-nav__tooltip">Project Reports</div>
            </button>
          </li>
          
          {/* Separator */}
          <li>
            <div className="eui-side-nav__separator" role="separator" />
          </li>
          
          {/* Section: Analytics */}
          <li className="eui-side-nav__section">
            <div className="eui-side-nav__section-title">Analytics</div>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="data-source" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Data Sources</span>
              </div>
              <div className="eui-side-nav__tooltip">Data Sources</div>
            </button>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="visuals" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Visuals</span>
              </div>
              <div className="eui-side-nav__tooltip">Visuals</div>
            </button>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="visuals-dashboard" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Dashboards</span>
              </div>
              <div className="eui-side-nav__tooltip">Dashboards</div>
            </button>
          </li>
          
          {/* Separator */}
          <li>
            <div className="eui-side-nav__separator" role="separator" />
          </li>
          
          {/* Section: People */}
          <li className="eui-side-nav__section">
            <div className="eui-side-nav__section-title">People</div>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="personal-assessment" aria-hidden="true" />
                <span className="eui-side-nav__item-label">My Assessments</span>
              </div>
              <div className="eui-side-nav__tooltip">My Assessments</div>
            </button>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="team-assessment" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Team Assessments</span>
              </div>
              <div className="eui-side-nav__tooltip">Team Assessments</div>
            </button>
          </li>
          
          <li>
            <button className="eui-side-nav__item" type="button">
              <div className="eui-side-nav__item-content">
                <span className="eui-side-nav__item-icon" data-eui-icon="org-assessment" aria-hidden="true" />
                <span className="eui-side-nav__item-label">Organization Assessments</span>
              </div>
              <div className="eui-side-nav__tooltip">Organization Assessments</div>
            </button>
          </li>
        </ul>
        
        {/* Collapsible empty area */}
        <button
          className="eui-side-nav__collapse-zone"
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          onMouseEnter={(e) => {
            const nav = e.currentTarget.closest('.eui-side-nav');
            if (nav) nav.setAttribute('data-eui-collapse-zone-hover', 'true');
          }}
          onMouseLeave={(e) => {
            const nav = e.currentTarget.closest('.eui-side-nav');
            if (nav) nav.removeAttribute('data-eui-collapse-zone-hover');
          }}
          aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
        />
      </div>
      
      {/* Footer */}
      <div className="eui-side-nav__footer">
        <div className="eui-side-nav__footer-avatar">
          <div className="eui-avatar" data-eui-size="md">
            <img src="https://i.pravatar.cc/150?img=12" alt="Alex Morgan" />
          </div>
        </div>
        <div className="eui-side-nav__footer-info">
          <div className="eui-side-nav__footer-name">Alex Morgan</div>
          <div className="eui-side-nav__footer-role">Head of Product</div>
        </div>
        <div className="eui-side-nav__tooltip">Alex Morgan<br />Head of Product</div>
      </div>
    </nav>
  );
};

