import { useState, useEffect } from 'react';
import { Cliente } from '../types/Cliente';
import { clienteService } from '../services/api';
import './ClienteCRUD.css';

const ClienteCRUD = () => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [clienteEditando, setClienteEditando] = useState<Cliente | null>(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [formData, setFormData] = useState<Omit<Cliente, 'id'>>({
    nomeCompleto: '',
    cpf: '',
    dataNascimento: '',
    email: '',
    telefone: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
  });
  const [erros, setErros] = useState<Record<string, string>>({});

  useEffect(() => {
    carregarClientes();
  }, []);

  const carregarClientes = async () => {
    try {
      const dados = await clienteService.getAll();
      setClientes(dados);
    } catch (error) {
      console.error('Erro ao carregar clientes:', error);
      alert('Erro ao carregar clientes. Certifique-se de que o json-server está rodando na porta 3001.');
    }
  };

  const validarEmail = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validarFormulario = (): boolean => {
    const novosErros: Record<string, string> = {};

    if (!formData.nomeCompleto.trim()) {
      novosErros.nomeCompleto = 'Nome completo é obrigatório';
    }

    if (!formData.cpf.trim()) {
      novosErros.cpf = 'CPF é obrigatório';
    }

    if (!formData.dataNascimento) {
      novosErros.dataNascimento = 'Data de nascimento é obrigatória';
    }

    if (!formData.email.trim()) {
      novosErros.email = 'Email é obrigatório';
    } else if (!validarEmail(formData.email)) {
      novosErros.email = 'Email inválido';
    }

    if (!formData.telefone.trim()) {
      novosErros.telefone = 'Telefone é obrigatório';
    }

    if (!formData.logradouro.trim()) {
      novosErros.logradouro = 'Logradouro é obrigatório';
    }

    if (!formData.numero.trim()) {
      novosErros.numero = 'Número é obrigatório';
    }

    if (!formData.bairro.trim()) {
      novosErros.bairro = 'Bairro é obrigatório';
    }

    if (!formData.cidade.trim()) {
      novosErros.cidade = 'Cidade é obrigatória';
    }

    if (!formData.estado.trim()) {
      novosErros.estado = 'Estado é obrigatório';
    } else if (formData.estado.length !== 2) {
      novosErros.estado = 'Estado deve ter 2 caracteres (ex: SP, RJ)';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Limpar erro do campo quando o usuário começar a digitar
    if (erros[name]) {
      setErros((prev) => {
        const novos = { ...prev };
        delete novos[name];
        return novos;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    try {
      if (clienteEditando && clienteEditando.id) {
        // Update
        await clienteService.update(clienteEditando.id, {
          ...formData,
          id: clienteEditando.id,
        });
        alert('Cliente atualizado com sucesso!');
      } else {
        // Create
        await clienteService.create(formData);
        alert('Cliente cadastrado com sucesso!');
      }

      resetarFormulario();
      carregarClientes();
    } catch (error) {
      console.error('Erro ao salvar cliente:', error);
      alert('Erro ao salvar cliente. Tente novamente.');
    }
  };

  const handleEditar = (cliente: Cliente) => {
    setClienteEditando(cliente);
    setFormData({
      nomeCompleto: cliente.nomeCompleto,
      cpf: cliente.cpf,
      dataNascimento: cliente.dataNascimento,
      email: cliente.email,
      telefone: cliente.telefone,
      logradouro: cliente.logradouro,
      numero: cliente.numero,
      complemento: cliente.complemento || '',
      bairro: cliente.bairro,
      cidade: cliente.cidade,
      estado: cliente.estado,
    });
    setMostrarModal(true);
  };

  const handleExcluir = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      try {
        await clienteService.delete(id);
        alert('Cliente excluído com sucesso!');
        carregarClientes();
      } catch (error) {
        console.error('Erro ao excluir cliente:', error);
        alert('Erro ao excluir cliente. Tente novamente.');
      }
    }
  };

  const resetarFormulario = () => {
    setFormData({
      nomeCompleto: '',
      cpf: '',
      dataNascimento: '',
      email: '',
      telefone: '',
      logradouro: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      estado: '',
    });
    setClienteEditando(null);
    setMostrarFormulario(false);
    setMostrarModal(false);
    setErros({});
  };

  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString('pt-BR');
  };

  return (
    <div className="crud-container">
      <h1>CRUD de Clientes</h1>

      <button
        className="btn-adicionar"
        onClick={() => {
          resetarFormulario();
          setMostrarFormulario(true);
        }}
      >
        + Adicionar Novo Cliente
      </button>

      {mostrarFormulario && !mostrarModal && (
        <div className="form-container">
          <h2>Cadastrar Novo Cliente</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>
                  Nome Completo <span className="obrigatorio">*</span>
                </label>
                <input
                  type="text"
                  name="nomeCompleto"
                  value={formData.nomeCompleto}
                  onChange={handleInputChange}
                  className={erros.nomeCompleto ? 'erro' : ''}
                />
                {erros.nomeCompleto && (
                  <span className="erro-mensagem">{erros.nomeCompleto}</span>
                )}
              </div>

              <div className="form-group">
                <label>
                  CPF <span className="obrigatorio">*</span>
                </label>
                <input
                  type="text"
                  name="cpf"
                  value={formData.cpf}
                  onChange={handleInputChange}
                  className={erros.cpf ? 'erro' : ''}
                />
                {erros.cpf && (
                  <span className="erro-mensagem">{erros.cpf}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Data de Nascimento <span className="obrigatorio">*</span>
                </label>
                <input
                  type="date"
                  name="dataNascimento"
                  value={formData.dataNascimento}
                  onChange={handleInputChange}
                  className={erros.dataNascimento ? 'erro' : ''}
                />
                {erros.dataNascimento && (
                  <span className="erro-mensagem">{erros.dataNascimento}</span>
                )}
              </div>

              <div className="form-group">
                <label>
                  Email <span className="obrigatorio">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={erros.email ? 'erro' : ''}
                />
                {erros.email && (
                  <span className="erro-mensagem">{erros.email}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Telefone <span className="obrigatorio">*</span>
                </label>
                <input
                  type="text"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleInputChange}
                  className={erros.telefone ? 'erro' : ''}
                />
                {erros.telefone && (
                  <span className="erro-mensagem">{erros.telefone}</span>
                )}
              </div>
            </div>

            <h3>Endereço</h3>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Logradouro <span className="obrigatorio">*</span>
                </label>
                <input
                  type="text"
                  name="logradouro"
                  value={formData.logradouro}
                  onChange={handleInputChange}
                  placeholder="Ex: Rua, Avenida"
                  className={erros.logradouro ? 'erro' : ''}
                />
                {erros.logradouro && (
                  <span className="erro-mensagem">{erros.logradouro}</span>
                )}
              </div>

              <div className="form-group">
                <label>
                  Número <span className="obrigatorio">*</span>
                </label>
                <input
                  type="text"
                  name="numero"
                  value={formData.numero}
                  onChange={handleInputChange}
                  className={erros.numero ? 'erro' : ''}
                />
                {erros.numero && (
                  <span className="erro-mensagem">{erros.numero}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Complemento</label>
                <input
                  type="text"
                  name="complemento"
                  value={formData.complemento}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>
                  Bairro <span className="obrigatorio">*</span>
                </label>
                <input
                  type="text"
                  name="bairro"
                  value={formData.bairro}
                  onChange={handleInputChange}
                  className={erros.bairro ? 'erro' : ''}
                />
                {erros.bairro && (
                  <span className="erro-mensagem">{erros.bairro}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Cidade <span className="obrigatorio">*</span>
                </label>
                <input
                  type="text"
                  name="cidade"
                  value={formData.cidade}
                  onChange={handleInputChange}
                  className={erros.cidade ? 'erro' : ''}
                />
                {erros.cidade && (
                  <span className="erro-mensagem">{erros.cidade}</span>
                )}
              </div>

              <div className="form-group">
                <label>
                  Estado (UF) <span className="obrigatorio">*</span>
                </label>
                <input
                  type="text"
                  name="estado"
                  value={formData.estado}
                  onChange={handleInputChange}
                  placeholder="Ex: SP, RJ"
                  maxLength={2}
                  className={erros.estado ? 'erro' : ''}
                />
                {erros.estado && (
                  <span className="erro-mensagem">{erros.estado}</span>
                )}
              </div>
            </div>

            <div className="form-buttons">
              <button type="submit" className="btn-salvar">
                Salvar
              </button>
              <button
                type="button"
                className="btn-cancelar"
                onClick={resetarFormulario}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {mostrarModal && (
        <div className="modal-overlay" onClick={resetarFormulario}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Editar Cliente</h2>
              <button className="btn-fechar" onClick={resetarFormulario}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>
                    Nome Completo <span className="obrigatorio">*</span>
                  </label>
                  <input
                    type="text"
                    name="nomeCompleto"
                    value={formData.nomeCompleto}
                    onChange={handleInputChange}
                    className={erros.nomeCompleto ? 'erro' : ''}
                  />
                  {erros.nomeCompleto && (
                    <span className="erro-mensagem">{erros.nomeCompleto}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>
                    CPF <span className="obrigatorio">*</span>
                  </label>
                  <input
                    type="text"
                    name="cpf"
                    value={formData.cpf}
                    onChange={handleInputChange}
                    className={erros.cpf ? 'erro' : ''}
                  />
                  {erros.cpf && (
                    <span className="erro-mensagem">{erros.cpf}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    Data de Nascimento <span className="obrigatorio">*</span>
                  </label>
                  <input
                    type="date"
                    name="dataNascimento"
                    value={formData.dataNascimento}
                    onChange={handleInputChange}
                    className={erros.dataNascimento ? 'erro' : ''}
                  />
                  {erros.dataNascimento && (
                    <span className="erro-mensagem">{erros.dataNascimento}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>
                    Email <span className="obrigatorio">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={erros.email ? 'erro' : ''}
                  />
                  {erros.email && (
                    <span className="erro-mensagem">{erros.email}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    Telefone <span className="obrigatorio">*</span>
                  </label>
                  <input
                    type="text"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleInputChange}
                    className={erros.telefone ? 'erro' : ''}
                  />
                  {erros.telefone && (
                    <span className="erro-mensagem">{erros.telefone}</span>
                  )}
                </div>
              </div>

              <h3>Endereço</h3>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    Logradouro <span className="obrigatorio">*</span>
                  </label>
                  <input
                    type="text"
                    name="logradouro"
                    value={formData.logradouro}
                    onChange={handleInputChange}
                    placeholder="Ex: Rua, Avenida"
                    className={erros.logradouro ? 'erro' : ''}
                  />
                  {erros.logradouro && (
                    <span className="erro-mensagem">{erros.logradouro}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>
                    Número <span className="obrigatorio">*</span>
                  </label>
                  <input
                    type="text"
                    name="numero"
                    value={formData.numero}
                    onChange={handleInputChange}
                    className={erros.numero ? 'erro' : ''}
                  />
                  {erros.numero && (
                    <span className="erro-mensagem">{erros.numero}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Complemento</label>
                  <input
                    type="text"
                    name="complemento"
                    value={formData.complemento}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>
                    Bairro <span className="obrigatorio">*</span>
                  </label>
                  <input
                    type="text"
                    name="bairro"
                    value={formData.bairro}
                    onChange={handleInputChange}
                    className={erros.bairro ? 'erro' : ''}
                  />
                  {erros.bairro && (
                    <span className="erro-mensagem">{erros.bairro}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    Cidade <span className="obrigatorio">*</span>
                  </label>
                  <input
                    type="text"
                    name="cidade"
                    value={formData.cidade}
                    onChange={handleInputChange}
                    className={erros.cidade ? 'erro' : ''}
                  />
                  {erros.cidade && (
                    <span className="erro-mensagem">{erros.cidade}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>
                    Estado (UF) <span className="obrigatorio">*</span>
                  </label>
                  <input
                    type="text"
                    name="estado"
                    value={formData.estado}
                    onChange={handleInputChange}
                    placeholder="Ex: SP, RJ"
                    maxLength={2}
                    className={erros.estado ? 'erro' : ''}
                  />
                  {erros.estado && (
                    <span className="erro-mensagem">{erros.estado}</span>
                  )}
                </div>
              </div>

              <div className="form-buttons">
                <button type="submit" className="btn-salvar">
                  Atualizar
                </button>
                <button
                  type="button"
                  className="btn-cancelar"
                  onClick={resetarFormulario}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="tabela-container">
        <h2>Lista de Clientes</h2>
        {clientes.length === 0 ? (
          <p className="sem-dados">Nenhum cliente cadastrado ainda.</p>
        ) : (
          <table className="tabela-clientes">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome Completo</th>
                <th>CPF</th>
                <th>Data Nasc.</th>
                <th>Email</th>
                <th>Telefone</th>
                <th>Endereço</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.id}</td>
                  <td>{cliente.nomeCompleto}</td>
                  <td>{cliente.cpf}</td>
                  <td>{formatarData(cliente.dataNascimento)}</td>
                  <td>{cliente.email}</td>
                  <td>{cliente.telefone}</td>
                  <td>
                    {cliente.logradouro}, {cliente.numero}
                    {cliente.complemento && ` - ${cliente.complemento}`}
                    <br />
                    {cliente.bairro}, {cliente.cidade} - {cliente.estado}
                  </td>
                  <td>
                    <div className="acoes">
                      <button
                        className="btn-editar"
                        onClick={() => handleEditar(cliente)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn-excluir"
                        onClick={() => cliente.id && handleExcluir(cliente.id)}
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ClienteCRUD;

