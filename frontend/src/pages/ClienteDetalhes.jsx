import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Chip,
  Button,
  Divider,
  Card,
  CardContent,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  Add,
  Phone,
  Email,
  Business,
  LocationOn,
} from '@mui/icons-material';
import { clientesAPI, acoesAPI } from '../services/api';
import Layout from '../components/Layout';

const ClienteDetalhes = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cliente, setCliente] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showNovaAcao, setShowNovaAcao] = useState(false);
  const [novaAcao, setNovaAcao] = useState({
    tipo: 'ligacao',
    descricao: '',
    data_acao: new Date().toISOString().slice(0, 16),
    resultado: 'pendente',
  });

  const fetchCliente = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await clientesAPI.getById(id);
      setCliente(response.data);
    } catch (err) {
      setError('Erro ao carregar cliente: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCliente();
  }, [id]);

  const handleAddAcao = async (e) => {
    e.preventDefault();
    try {
      await acoesAPI.create({
        ...novaAcao,
        cliente: id,
      });
      setNovaAcao({
        tipo: 'ligacao',
        descricao: '',
        data_acao: new Date().toISOString().slice(0, 16),
        resultado: 'pendente',
      });
      setShowNovaAcao(false);
      fetchCliente();
    } catch (err) {
      setError('Erro ao adicionar ação: ' + err.message);
    }
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          <CircularProgress />
        </Box>
      </Layout>
    );
  }

  if (!cliente) {
    return (
      <Layout>
        <Alert severity="error">Cliente não encontrado</Alert>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Button startIcon={<ArrowBack />} onClick={() => navigate('/clientes')}>
            Voltar
          </Button>
          <Button
            variant="contained"
            startIcon={<Edit />}
            onClick={() => navigate(`/clientes/${id}/editar`)}
          >
            Editar
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h4" gutterBottom>
                {cliente.nome}
              </Typography>
              <Chip label={cliente.status} color="primary" sx={{ mb: 2 }} />

              <Divider sx={{ my: 2 }} />

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Email sx={{ mr: 1, color: 'text.secondary' }} />
                    <Typography>{cliente.email || 'Não informado'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Phone sx={{ mr: 1, color: 'text.secondary' }} />
                    <Typography>{cliente.telefone || 'Não informado'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Business sx={{ mr: 1, color: 'text.secondary' }} />
                    <Typography>{cliente.empresa || 'Não informado'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />
                    <Typography>
                      {cliente.cidade && cliente.estado
                        ? `${cliente.cidade} - ${cliente.estado}`
                        : 'Não informado'}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

              {cliente.observacoes && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    Observações
                  </Typography>
                  <Typography color="text.secondary">
                    {cliente.observacoes}
                  </Typography>
                </>
              )}
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Informações Adicionais
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>Origem:</strong> {cliente.origem || 'Não informado'}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>Valor Potencial:</strong>{' '}
                  {cliente.valor_potencial
                    ? `R$ ${parseFloat(cliente.valor_potencial).toFixed(2)}`
                    : 'Não informado'}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>Responsável:</strong>{' '}
                  {cliente.usuario_responsavel?.username || 'Não atribuído'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Cadastro:</strong>{' '}
                  {new Date(cliente.data_cadastro).toLocaleDateString('pt-BR')}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  mb: 2,
                }}
              >
                <Typography variant="h6">
                  Ações ({cliente.acoes?.length || 0})
                </Typography>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Add />}
                  onClick={() => setShowNovaAcao(!showNovaAcao)}
                >
                  Nova Ação
                </Button>
              </Box>

              {showNovaAcao && (
                <Paper sx={{ p: 2, mb: 2, bgcolor: 'grey.50' }}>
                  <form onSubmit={handleAddAcao}>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <InputLabel>Tipo</InputLabel>
                          <Select
                            value={novaAcao.tipo}
                            label="Tipo"
                            onChange={(e) =>
                              setNovaAcao({ ...novaAcao, tipo: e.target.value })
                            }
                          >
                            <MenuItem value="ligacao">Ligação</MenuItem>
                            <MenuItem value="email">E-mail</MenuItem>
                            <MenuItem value="reuniao">Reunião</MenuItem>
                            <MenuItem value="proposta">Proposta</MenuItem>
                            <MenuItem value="negociacao">Negociação</MenuItem>
                            <MenuItem value="fechamento">Fechamento</MenuItem>
                            <MenuItem value="outro">Outro</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          type="datetime-local"
                          label="Data da Ação"
                          value={novaAcao.data_acao}
                          onChange={(e) =>
                            setNovaAcao({
                              ...novaAcao,
                              data_acao: e.target.value,
                            })
                          }
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          multiline
                          rows={3}
                          label="Descrição"
                          value={novaAcao.descricao}
                          onChange={(e) =>
                            setNovaAcao({
                              ...novaAcao,
                              descricao: e.target.value,
                            })
                          }
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <InputLabel>Resultado</InputLabel>
                          <Select
                            value={novaAcao.resultado}
                            label="Resultado"
                            onChange={(e) =>
                              setNovaAcao({
                                ...novaAcao,
                                resultado: e.target.value,
                              })
                            }
                          >
                            <MenuItem value="positivo">Positivo</MenuItem>
                            <MenuItem value="negativo">Negativo</MenuItem>
                            <MenuItem value="neutro">Neutro</MenuItem>
                            <MenuItem value="pendente">Pendente</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button type="submit" variant="contained" fullWidth>
                            Salvar
                          </Button>
                          <Button
                            variant="outlined"
                            fullWidth
                            onClick={() => setShowNovaAcao(false)}
                          >
                            Cancelar
                          </Button>
                        </Box>
                      </Grid>
                    </Grid>
                  </form>
                </Paper>
              )}

              {cliente.acoes && cliente.acoes.length > 0 ? (
                <List>
                  {cliente.acoes.map((acao) => (
                    <ListItem
                      key={acao.id}
                      sx={{
                        border: 1,
                        borderColor: 'divider',
                        borderRadius: 1,
                        mb: 1,
                      }}
                    >
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip label={acao.tipo} size="small" />
                            <Chip
                              label={acao.resultado}
                              size="small"
                              color={
                                acao.resultado === 'positivo'
                                  ? 'success'
                                  : acao.resultado === 'negativo'
                                  ? 'error'
                                  : 'default'
                              }
                            />
                            <Typography variant="body2" color="text.secondary">
                              {new Date(acao.data_acao).toLocaleString('pt-BR')}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          <>
                            <Typography variant="body2" sx={{ mt: 1 }}>
                              {acao.descricao}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Por: {acao.usuario?.username || 'Sistema'}
                            </Typography>
                          </>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography color="text.secondary" align="center">
                  Nenhuma ação registrada
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Layout>
  );
};

export default ClienteDetalhes;
