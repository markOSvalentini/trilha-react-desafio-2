
import { useState } from 'react';
import gitLogo from '../assets/github.png'
import Input from '../components/Input';
import Button from '../components/Button';
import ItemRepo from '../components/ItemRepo';
import { api } from '../services/api';

import { Container, Form, Message, Empty, List } from './styles';

function App() {

  const [currentRepo, setCurrentRepo] = useState('');
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);


  const handleSearchRepo = async (event) => {
    event.preventDefault();

    const repoName = currentRepo
      .trim()
      .replace(/^(https?:\/\/)?(www\.)?github\.com\//i, '')
      .replace(/(\.git)?\/*$/, '');

    if (!/^[^/\s]+\/[^/\s]+$/.test(repoName)) {
      setError('Digite no formato dono/nome, por exemplo facebook/react.');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const { data } = await api.get(`repos/${repoName}`);

      if (repos.some(repo => repo.id === data.id)) {
        setError('Esse repositório já está na lista.');
        return;
      }

      setRepos(prev => [data, ...prev]);
      setCurrentRepo('');
    } catch (err) {
      setError(err.response?.status === 404
        ? 'Repositório não encontrado.'
        : 'Não foi possível buscar agora. Tente novamente em instantes.');
    } finally {
      setIsLoading(false);
    }
  }

  const handleChange = (event) => {
    setCurrentRepo(event.target.value);
    setError('');
  }

  const handleRemoveRepo = (id) => {
    setRepos(prev => prev.filter(repo => repo.id !== id));
  }


  return (
    <Container>
      <img src={gitLogo} width={72} height={72} alt=""/>
      <h1>GitHub Wiki</h1>
      <Form onSubmit={handleSearchRepo}>
        <Input
          value={currentRepo}
          onChange={handleChange}
          placeholder="dono/nome, ex.: facebook/react"
          aria-label="Repositório"
          aria-invalid={Boolean(error)}
          autoFocus
          spellCheck={false}
          autoCapitalize="none"
        />
        <Button disabled={isLoading}>{isLoading ? 'Buscando…' : 'Buscar'}</Button>
      </Form>
      <Message role="alert">{error}</Message>
      {repos.length === 0
        ? <Empty>Sua lista está vazia. Busque um repositório para começar.</Empty>
        : <List>
            {repos.map(repo => <ItemRepo key={repo.id} handleRemoveRepo={handleRemoveRepo} repo={repo}/>)}
          </List>
      }
    </Container>
  );
}

export default App;
