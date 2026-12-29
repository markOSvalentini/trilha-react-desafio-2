import React from 'react'

import { ItemContainer } from './styles';

function ItemRepo({repo, handleRemoveRepo}) {

  const handleRemove = () => {
    handleRemoveRepo(repo.id)
  }

  return (
    <ItemContainer>
        <header>
          <img src={repo.owner?.avatar_url} width={48} height={48} alt=""/>
          <div>
            <h2>{repo.name}</h2>
            <p>{repo.full_name}</p>
          </div>
        </header>
        {repo.description && <p>{repo.description}</p>}
        <p>
          {repo.language && <span>{repo.language}</span>}
          <span>★ {(repo.stargazers_count ?? 0).toLocaleString('pt-BR')} estrelas</span>
        </p>
        <footer>
          <a href={repo.html_url} rel="noreferrer" target="_blank">Ver repositório</a>
          <button type="button" onClick={handleRemove} aria-label={`Remover ${repo.full_name}`}>Remover</button>
        </footer>
    </ItemContainer>
  )
}

export default ItemRepo;
