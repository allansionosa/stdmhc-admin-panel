import { useQuery } from '@tanstack/react-query';
import { useUser } from '../../store/store';
import { getBranches } from '../../api';

const useBranches = () => {
  const { token } = useUser();
  return useQuery({
    queryKey: ['branch'],
    queryFn: () => getBranches(token),
    select: (data) =>
      data.map((item) => ({
        value: item.branch,
        label: item.branch.toUpperCase(),
      })),
  });
};

export default useBranches;
