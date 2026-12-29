import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

function LocationPermissionDialog({ open, onClose, onAllow, loading = false }) {
  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      PaperProps={{
        dir: 'rtl',
        sx: {
          backgroundColor: '#0f172a',
          color: '#f8fafc',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          maxWidth: '400px',
          width: '100%',
          p: 1,
        },
      }}
    >
      <DialogTitle>
        <Stack direction="row" alignItems="center" spacing={1}>
          <LocationOnIcon sx={{ color: '#38bdf8' }} />
          <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
            Sala7iyat al-Mawqi3
          </Typography>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Typography variant="body2" sx={{ color: 'rgba(248, 250, 252, 0.8)', lineHeight: 1.7 }}>
          Ya7taj at-tatbiq ila al-wosol ila mawqi3ak al-jughrafi li-3ard darajat al-harara w wasf at-taqs fi mintaqtak. Lan yatim hifz al-ihdathiyat ba3d at-talab.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
        <Button
          onClick={onClose}
          disabled={loading}
          sx={{ color: 'rgba(248, 250, 252, 0.7)' }}
        >
          Rafd
        </Button>
        <Button
          variant="contained"
          onClick={onAllow}
          disabled={loading}
          sx={{
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            fontWeight: 700,
          }}
        >
          Samah bi-l-Mawqi3
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default LocationPermissionDialog;