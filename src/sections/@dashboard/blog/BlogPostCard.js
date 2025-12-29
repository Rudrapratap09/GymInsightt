import PropTypes from 'prop-types';
import { Link as RouterLink } from 'react-router-dom';
// material
import { styled } from '@mui/material/styles';
import { Link, Card, Grid, Typography, CardContent } from '@mui/material';

// ----------------------------------------------------------------------
// GymInsight - Workout Tip Card (Simplified, Beginner Level)
// ----------------------------------------------------------------------

const CardMediaStyle = styled('div')({
  position: 'relative',
  paddingTop: '56%'
});

const CoverImgStyle = styled('img')({
  top: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  position: 'absolute'
});

BlogPostCard.propTypes = {
  post: PropTypes.object.isRequired
};

export default function BlogPostCard({ post }) {
  const { cover, title, trainer } = post;

  return (
    <Grid item xs={12} sm={6} md={4}>
      <Card>
        <CardMediaStyle>
          <CoverImgStyle alt={title} src={cover} />
        </CardMediaStyle>

        <CardContent>
          <Typography variant="caption" color="text.secondary">
            GymInsight • Workout Tip
          </Typography>

          <Link
            component={RouterLink}
            to="#"
            underline="hover"
            color="inherit"
          >
            <Typography variant="subtitle1" sx={{ mt: 0.5 }}>
              {title}
            </Typography>
          </Link>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Trainer: {trainer}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  );
}
