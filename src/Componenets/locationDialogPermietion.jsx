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
        dir: 'ltr',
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
            Location Permission
          </Typography>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Typography variant="body2" sx={{ color: 'rgba(0, 0, 0, 0.8)', lineHeight: 1.7 }}>
          This app needs access to your geographic location to show temperature and weather details for your area. Your coordinates are not stored after the request.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
        <Button
          onClick={onClose}
          disabled={loading}
          sx={{ color: "#3b82f6" }}
        >
          Deny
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
          Allow Location
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default LocationPermissionDialog;