import { useQuery } from '@tanstack/react-query';
import { useUser } from '../../store/store';
import { getHmo } from '../../api';

const useHmo = () => {
  const { token } = useUser();
  return useQuery({
    queryKey: ['hmo'],
    queryFn: () => getHmo(token),
    select: (data) =>
      data.map((item) => ({
        value: item.name,
        label: item.name.toUpperCase(),
      })),
  });
};

export default useHmo;
