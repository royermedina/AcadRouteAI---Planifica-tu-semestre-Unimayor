/**
 * Visualización Cytoscape.js del semestre.
 */
const CytoscapeGraph = {
  cy: null,

  mount(containerId, graphData, onNodeSelect) {
    const el = document.getElementById(containerId);
    if (!el) return;

    if (typeof cytoscape === 'undefined') {
      console.error('Cytoscape library is not loaded. Please check if the script tag is included.');
      return;
    }

    const elements = [
      ...graphData.nodes.map((n) => ({
        data: {
          id: n.id,
          label: n.label,
          difficulty: n.difficulty,
          hours: n.hours,
          color: GraphEngine.difficultyColor(n.difficulty)
        }
      })),
      ...graphData.edges.map((e, i) => ({
        data: {
          id: `e-${i}`,
          source: e.source,
          target: e.target,
          weight: e.weight,
          reason: e.reason,
          width: 2 + e.weight * 8
        }
      }))
    ];

    if (this.cy) this.cy.destroy();

    try {
      this.cy = cytoscape({
        container: el,
        elements,
        style: [
          {
            selector: 'node',
            style: {
              label: 'data(label)',
              'text-valign': 'center',
              'text-halign': 'center',
              'font-size': '10px',
              'text-wrap': 'wrap',
              'text-max-width': '90px',
              width: 56,
              height: 56,
              'background-color': 'data(color)',
              color: '#fff',
              'border-width': 2,
              'border-color': '#1e293b',
              'overlay-padding': 6
            }
          },
          {
            selector: 'edge',
            style: {
              width: 'data(width)',
              'line-color': '#64748b',
              'curve-style': 'bezier',
              opacity: 0.85,
              'target-arrow-shape': 'none'
            }
          },
          {
            selector: 'edge[weight >= 0.75]',
            style: {
              'line-color': '#ef4444',
              opacity: 1
            }
          },
          {
            selector: 'edge[weight >= 0.55][weight < 0.75]',
            style: {
              'line-color': '#f59e0b'
            }
          },
          {
            selector: 'node:selected',
            style: {
              'border-width': 4,
              'border-color': '#3b82f6'
            }
          }
        ],
        layout: { name: 'cose', animate: true, padding: 40, nodeRepulsion: 8000 },
        minZoom: 0.3,
        maxZoom: 2.5,
        wheelSensitivity: 0.3
      });

      this.cy.on('tap', 'node', (evt) => {
        const d = evt.target.data();
        onNodeSelect?.(d);
      });

      this.cy.on('mouseover', 'node', (evt) => {
        evt.target.style('border-width', 3);
      });
      this.cy.on('mouseout', 'node', (evt) => {
        if (!evt.target.selected()) evt.target.style('border-width', 2);
      });
    } catch (error) {
      console.error('Error initializing Cytoscape:', error);
    }
  },

  fit() {
    this.cy?.fit(undefined, 50);
  },

  exportPng() {
    if (!this.cy) return null;
    return this.cy.png({ scale: 2, bg: '#0f172a' });
  }
};
