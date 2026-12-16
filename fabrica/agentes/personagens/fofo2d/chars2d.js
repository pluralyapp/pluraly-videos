const { mae, crianca, place } = require('./fig');
const LOOKS = {
  mae: {
    a: { pele: '#F2C9A8', hair: '#D9AE5E', roupa: '#A98BEF', calca: '#34406E', sapato: '#3B2A47', estilo: 'rabo' },
    b: { pele: '#F0C4A4', hair: '#4A3028', roupa: '#F0B429', calca: '#34406E', sapato: '#3B2A47', estilo: 'liso' },
    c: { pele: '#7A4A33', hair: '#2A1E2E', roupa: '#F28A66', calca: '#34406E', sapato: '#3B2A47', estilo: 'afro' },
    d: { pele: '#C58A5C', hair: '#3A2622', roupa: '#3DBE82', calca: '#34406E', sapato: '#3B2A47', estilo: 'longo' }
  },
  crianca: {
    a: { pele: '#F0C4A4', hair: '#B98A5A', roupa: '#4CC38A', short: '#2E3A66', estilo: 'curto' },
    b: { pele: '#F0C4A4', hair: '#4A3028', roupa: '#F7CF4A', short: '#8E74D8', estilo: 'marias' },
    c: { pele: '#8A5638', hair: '#2A1E2E', roupa: '#5B8FF0', short: '#8E74D8', estilo: 'cachos' },
    d: { pele: '#C58A5C', hair: '#3A2622', roupa: '#F59AB8', short: '#2E3A66', estilo: 'coque' },
    a_g: { pele: '#F2C9A8', hair: '#D9AE5E', roupa: '#FFB04D', short: '#8E74D8', estilo: 'marias' },
    b_b: { pele: '#F0C4A4', hair: '#4A3028', roupa: '#5BC0DE', short: '#2E3A66', estilo: 'curto' },
    c_g: { pele: '#8A5638', hair: '#2A1E2E', roupa: '#F7CF4A', short: '#8E74D8', estilo: 'coque' },
    d_b: { pele: '#C58A5C', hair: '#3A2622', roupa: '#4CC38A', short: '#2E3A66', estilo: 'curto' }
  }
};
module.exports = { mae, crianca, place, LOOKS };
