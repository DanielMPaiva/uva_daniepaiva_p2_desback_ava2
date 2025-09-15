const axios = require('axios');
async function fetchAddressByCep(cep) {
  const sanitized = cep.replace(/\D/g,'');
  const url = `https://viacep.com.br/ws/${sanitized}/json/`;
  const res = await axios.get(url);
  if (res.data && !res.data.erro) return res.data;
  throw new Error('CEP não encontrado');
}
module.exports = { fetchAddressByCep };
