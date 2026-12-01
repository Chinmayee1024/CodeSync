public class NeonNumber
{
	public static void main(String[] args) 
	{
		int n=9;
		int square=n*n;
		int sum=0;
		System.out.println(isNeon(n,square,sum));
	}
	public static boolean isNeon(int n,int square,int sum)
	{
		if(square==0)return n==sum;
		sum+=square%10;
		return isNeon(n,square/10,sum);
	}
}