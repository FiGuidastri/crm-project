import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
} from '@mui/material';
import { People, Upload, Add } from '@mui/icons-material';
import Layout from '../components/Layout';

const Dashboard = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: 'Gerenciar Clientes',
      description: 'Visualize e gerencie todos os seus clientes',
      icon: <People sx={{ fontSize: 60, color: 'primary.main' }} />,
      action: () => navigate('/clientes'),
      buttonText: 'Ver Clientes',
    },
    {
      title: 'Adicionar Cliente',
      description: 'Cadastre um novo cliente manualmente',
      icon: <Add sx={{ fontSize: 60, color: 'success.main' }} />,
      action: () => navigate('/clientes/novo'),
      buttonText: 'Novo Cliente',
    },
    {
      title: 'Importar Planilha',
      description: 'Importe múltiplos clientes via arquivo Excel',
      icon: <Upload sx={{ fontSize: 60, color: 'info.main' }} />,
      action: () => navigate('/importar'),
      buttonText: 'Importar',
    },
  ];

  return (
    <Layout>
      <Box>
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Bem-vindo ao sistema CRM. Selecione uma opção abaixo para começar.
        </Typography>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {cards.map((card, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Paper
                sx={{
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                {card.icon}
                <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
                  {card.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2, flexGrow: 1 }}
                >
                  {card.description}
                </Typography>
                <Button
                  variant="contained"
                  onClick={card.action}
                  fullWidth
                >
                  {card.buttonText}
                </Button>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Layout>
  );
};

export default Dashboard;
