import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Alert,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';
import { CloudUpload, CheckCircle, Error } from '@mui/icons-material';
import { clientesAPI } from '../services/api';
import Layout from '../components/Layout';

const Importar = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError('');
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Selecione um arquivo Excel');
      return;
    }

    setUploading(true);
    setError('');
    setResult(null);

    try {
      const response = await clientesAPI.uploadPlanilha(file);
      setResult(response.data);
      setFile(null);
      // Limpar o input file
      document.getElementById('file-input').value = '';
    } catch (err) {
      setError(
        err.response?.data?.error || 'Erro ao enviar arquivo: ' + err.message
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <Layout>
      <Box>
        <Typography variant="h4" gutterBottom>
          Importar Clientes
        </Typography>

        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Instruções
          </Typography>
          <Typography variant="body2" paragraph>
            A planilha deve estar no formato Excel (.xlsx ou .xls) e conter as
            seguintes colunas:
          </Typography>
          <ul>
            <li>
              <strong>nome</strong> (obrigatório)
            </li>
            <li>email</li>
            <li>telefone</li>
            <li>empresa</li>
            <li>endereco</li>
            <li>cidade</li>
            <li>estado</li>
            <li>cep</li>
            <li>status (lead, prospecto, cliente, inativo)</li>
            <li>origem</li>
            <li>valor_potencial</li>
            <li>observacoes</li>
          </ul>
          <Typography variant="body2" color="text.secondary">
            Se um cliente com o mesmo email ou nome já existir, ele será
            atualizado com as novas informações.
          </Typography>
        </Paper>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {result && (
          <Alert
            severity="success"
            icon={<CheckCircle />}
            sx={{ mb: 2 }}
          >
            <Typography variant="body1" gutterBottom>
              <strong>Importação concluída!</strong>
            </Typography>
            <Typography variant="body2">
              • {result.criados} clientes criados
            </Typography>
            <Typography variant="body2">
              • {result.atualizados} clientes atualizados
            </Typography>
            <Typography variant="body2">
              • Total processado: {result.total_processados}
            </Typography>
          </Alert>
        )}

        {result && result.erros && result.erros.length > 0 && (
          <Paper sx={{ p: 2, mb: 2 }}>
            <Typography variant="h6" color="error" gutterBottom>
              Erros encontrados:
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Linha</TableCell>
                    <TableCell>Erro</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {result.erros.map((erro, index) => (
                    <TableRow key={index}>
                      <TableCell>{erro.linha}</TableCell>
                      <TableCell>{erro.erro}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}

        <Paper sx={{ p: 3 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <input
              id="file-input"
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            <label htmlFor="file-input">
              <Button
                variant="outlined"
                component="span"
                startIcon={<CloudUpload />}
                size="large"
              >
                Selecionar Arquivo
              </Button>
            </label>

            {file && (
              <Chip
                label={file.name}
                onDelete={() => {
                  setFile(null);
                  document.getElementById('file-input').value = '';
                }}
              />
            )}

            <Button
              variant="contained"
              size="large"
              onClick={handleUpload}
              disabled={!file || uploading}
              startIcon={<CloudUpload />}
            >
              {uploading ? 'Enviando...' : 'Importar'}
            </Button>

            {uploading && (
              <Box sx={{ width: '100%', mt: 2 }}>
                <LinearProgress />
              </Box>
            )}
          </Box>
        </Paper>
      </Box>
    </Layout>
  );
};

export default Importar;
